import typeDefs from "./localSchema.graphql";
import { makeExecutableSchema } from "@graphql-tools/schema";
import type {
  Resolvers,
  PersistedQueryLinkCacheSizes,
  RemoveTypenameFromVariablesLinkCacheSizes,
  MemoryInternalsCaches,
} from "./types/resolvers";
import { getOperationName } from "@apollo/client/utilities/internal";
import { GraphQLError, print } from "graphql";
import { gte } from "semver";
import type { MemoryInternalsV3 } from "@/extension/tab/v3/types";
import type { MemoryInternalsV4 } from "@/extension/tab/v4/types";
import { isExtensionInvalidatedError } from "@/extension/errorMessages";
import type { CacheWrite } from "@/extension/tab/shared/types";
import { diff } from "./utilities/diff";
import { createId } from "@/utils/createId";
import { getRpcClient } from "@/extension/devtools/panelRpcClient";
import type { RpcClient } from "@/extension/rpc";

function withRpcClient(id?: string): RpcClient {
  let rpcClient = getRpcClient().withTimeout(10_000);

  if (id) {
    rpcClient = rpcClient.withClientId(id);
  }

  function withInvalidatedHandling<TArgs extends any[], TReturn>(
    cb: (...args: TArgs) => Promise<TReturn>
  ): (...args: TArgs) => Promise<TReturn> {
    return async (...args: TArgs) => {
      try {
        return await cb(...args);
      } catch (e) {
        if (isExtensionInvalidatedError(e)) {
          throw new GraphQLError(e.message, {
            extensions: {
              code: "EXTENSION_INVALIDATED",
            },
          });
        } else {
          throw e;
        }
      }
    };
  }

  return {
    ...rpcClient,
    aggregate: withInvalidatedHandling((...args) =>
      rpcClient.aggregate(...args)
    ) as typeof rpcClient.aggregate,
    request: withInvalidatedHandling((...args) =>
      rpcClient.request(...args)
    ) as typeof rpcClient.request,
  };
}

export function createSchema() {
  return makeExecutableSchema({
    typeDefs,
    resolvers: createResolvers(),
  });
}

const diffResolver = ({ cache }: CacheWrite) => diff(cache.before, cache.after);

function createResolvers(): Resolvers {
  return {
    Query: {
      clients: () =>
        withRpcClient()
          .aggregate("getClient")
          .then((clients) => clients.filter(Boolean)),
      client: (_, { id }) => withRpcClient(id).request("getClient"),
    },
    Subscription: {
      cacheWritten: {
        resolve: (cacheWrite: CacheWrite) => ({
          ...cacheWrite,
          id: createId(),
        }),
        subscribe: (_, args, context: { abortSignal?: AbortSignal }) => {
          return withRpcClient(args.clientId)
            .withSignal(context.abortSignal)
            .stream("cacheWrite");
        },
      },
    },
    CacheWrite: {
      __resolveType: (cacheWrite) => {
        if (cacheWrite.type === "writeQuery") {
          return "WriteQueryCacheWrite";
        }

        if (cacheWrite.type === "writeFragment") {
          return "WriteFragmentCacheWrite";
        }

        if (cacheWrite.type === "modify") {
          return "CacheModifyWrite";
        }

        return "DirectCacheWrite";
      },
    },
    DirectCacheWrite: {
      diff: diffResolver,
    },
    WriteFragmentCacheWrite: {
      diff: diffResolver,
    },
    WriteQueryCacheWrite: {
      diff: diffResolver,
    },
    CacheModifyWrite: {
      diff: diffResolver,
    },
    GraphQLDocument: {
      string: print,
      ast: (document) => document,
    },
    Client: {
      __resolveType: (client) => {
        return gte(client.version, "4.0.0") ? "ClientV4" : "ClientV3";
      },
    },
    ClientV3: {
      cache: (client) => withRpcClient(client.id).request("getCache"),
      cacheWrites: () => [],
      queries: (client) => client,
      mutations: (client) => client,
      memoryInternals: async (client) => {
        const memoryInternals = await withRpcClient(client.id).request(
          "getV3MemoryInternals"
        );

        if (!memoryInternals) {
          return null;
        }

        const { sizes, limits } = memoryInternals;

        return {
          raw: memoryInternals,
          caches: {
            ...formatMemoryInternalsCaches(memoryInternals),
            parser: getCacheSize("parser", sizes.parser, limits),
          },
        };
      },
    },
    ClientV4: {
      cache: (client) => withRpcClient(client.id).request("getCache"),
      cacheWrites: () => [],
      queries: (client) => client,
      mutations: (client) => client,
      memoryInternals: async (client) => {
        const memoryInternals = await withRpcClient(client.id).request(
          "getV4MemoryInternals"
        );

        if (!memoryInternals) {
          return null;
        }

        return {
          raw: memoryInternals,
          caches: formatMemoryInternalsCaches(memoryInternals),
        };
      },
    },
    ClientQueries: {
      __resolveType: (client) => {
        return gte(client.version, "4.0.0")
          ? "ClientV4Queries"
          : "ClientV3Queries";
      },
    },
    ClientMutations: {
      __resolveType: (client) => {
        return gte(client.version, "4.0.0")
          ? "ClientV4Mutations"
          : "ClientV3Mutations";
      },
    },
    ClientV3Queries: {
      total: (client) => client.queryCount,
      items: async (client) => {
        const queries = await withRpcClient(client.id).request("getV3Queries");

        return queries.map((query) => {
          return {
            id: query.id,
            name: getOperationName(query.document),
            queryString: print(query.document),
            variables: query.variables ?? null,
            cachedData: query.cachedData ?? null,
            options: query.options ?? null,
            networkStatus: query.networkStatus,
            error: query.error,
            pollInterval: query.pollInterval,
          };
        });
      },
    },
    ClientV4Queries: {
      total: (client) => client.queryCount,
      items: async (client) => {
        const queries = await withRpcClient(client.id).request("getV4Queries");

        return queries.map((query) => {
          return {
            id: query.id,
            name: getOperationName(query.document),
            queryString: print(query.document),
            variables: query.variables ?? null,
            cachedData: query.cachedData ?? null,
            options: query.options ?? null,
            networkStatus: query.networkStatus,
            error: query.error,
            pollInterval: query.pollInterval,
          };
        });
      },
    },
    ClientV3Mutations: {
      total: (client) => client.mutationCount,
      items: async (client) => {
        const mutations = await withRpcClient(client.id).request(
          "getV3Mutations"
        );

        return mutations.map((mutation, index) => ({
          id: String(index),
          name: getOperationName(mutation.document),
          mutationString: print(mutation.document),
          variables: mutation.variables ?? null,
          loading: mutation.loading,
          error: mutation.error,
        }));
      },
    },
    ClientV3MutationError: {
      __resolveType: (error) => {
        if (error.name === "ApolloError") {
          return "SerializedApolloError";
        }

        return "SerializedError";
      },
    },
    ClientV4Mutations: {
      total: (client) => client.mutationCount,
      items: async (client) => {
        const mutations = await withRpcClient(client.id).request(
          "getV4Mutations"
        );

        return mutations.map((mutation, index) => ({
          id: String(index),
          name: getOperationName(mutation.document),
          loading: mutation.loading,
          mutationString: print(mutation.document),
          variables: mutation.variables ?? null,
          error: mutation.error,
        }));
      },
    },
    ErrorLike: {
      __resolveType: (error) => {
        switch (error.name) {
          case "CombinedGraphQLErrors":
            return "SerializedCombinedGraphQLErrors";
          case "CombinedProtocolErrors":
            return "SerializedCombinedProtocolErrors";
          case "LocalStateError":
            return "SerializedLocalStateError";
          case "ServerError":
            return "SerializedServerError";
          case "ServerParserError":
            return "SerializedServerParseError";
          case "UnconventionalError":
            return "SerializedUnconventionalError";
          default:
            return "SerializedError";
        }
      },
    },
  };
}

type MemoryLimits = Record<string, number | undefined>;

function getCacheSize(
  key: string,
  size: number | undefined,
  limits: MemoryLimits
) {
  return { key, size: size ?? null, limit: limits[key] ?? null };
}

function getDocumentTransformCacheSizes(
  caches: Array<{ cache: number }>,
  limits: MemoryLimits
) {
  return caches.map(({ cache }) => ({
    cache: getCacheSize("documentTransform.cache", cache, limits),
  }));
}

interface PersistedQueryLinkCache {
  PersistedQueryLink: {
    persistedQueryHashes: number;
  };
}

function isPersistedQueryLinkCache(
  cache: unknown
): cache is PersistedQueryLinkCache {
  return (
    typeof cache === "object" && cache !== null && "PersistedQueryLink" in cache
  );
}

interface RemoveTypenameFromVariablesLinkCache {
  removeTypenameFromVariables: {
    getVariableDefinitions: number;
  };
}

function isRemoveTypenameFromVariablesLinkCache(
  cache: unknown
): cache is RemoveTypenameFromVariablesLinkCache {
  return (
    typeof cache === "object" &&
    cache !== null &&
    "removeTypenameFromVariables" in cache
  );
}

function getLinkCacheSize(
  linkCache: unknown,
  limits: MemoryLimits
):
  | PersistedQueryLinkCacheSizes
  | RemoveTypenameFromVariablesLinkCacheSizes
  | null {
  if (isPersistedQueryLinkCache(linkCache)) {
    return {
      __typename: "PersistedQueryLinkCacheSizes",
      persistedQueryHashes: getCacheSize(
        "PersistedQueryLink.persistedQueryHashes",
        linkCache.PersistedQueryLink.persistedQueryHashes,
        limits
      ),
    } satisfies PersistedQueryLinkCacheSizes;
  }

  if (isRemoveTypenameFromVariablesLinkCache(linkCache)) {
    return {
      __typename: "RemoveTypenameFromVariablesLinkCacheSizes",
      getVariableDefinitions: getCacheSize(
        "removeTypenameFromVariables.getVariableDefinitions",
        linkCache.removeTypenameFromVariables.getVariableDefinitions,
        limits
      ),
    } satisfies RemoveTypenameFromVariablesLinkCacheSizes;
  }

  return null;
}

function formatMemoryInternalsCaches(
  memoryInternals: MemoryInternalsV3 | MemoryInternalsV4
): MemoryInternalsCaches {
  const { sizes, limits } = memoryInternals;

  return {
    print: getCacheSize("print", sizes.print, limits),
    canonicalStringify: getCacheSize(
      "canonicalStringify",
      sizes.canonicalStringify,
      limits
    ),
    links: sizes.links
      .map((linkCache) => getLinkCacheSize(linkCache, limits))
      .filter(Boolean),
    queryManager: {
      getDocumentInfo: getCacheSize(
        "queryManager.getDocumentInfo",
        sizes.queryManager.getDocumentInfo,
        limits
      ),
      documentTransforms: getDocumentTransformCacheSizes(
        sizes.queryManager.documentTransforms,
        limits
      ),
    },
    fragmentRegistry: {
      lookup: getCacheSize(
        "fragmentRegistry.lookup",
        sizes.fragmentRegistry?.lookup,
        limits
      ),
      findFragmentSpreads: getCacheSize(
        "fragmentRegistry.findFragmentSpreads",
        sizes.fragmentRegistry?.findFragmentSpreads,
        limits
      ),
      transform: getCacheSize(
        "fragmentRegistry.transform",
        sizes.fragmentRegistry?.transform,
        limits
      ),
    },
    cache: {
      fragmentQueryDocuments: getCacheSize(
        "cache.fragmentQueryDocuments",
        sizes.cache?.fragmentQueryDocuments,
        limits
      ),
    },
    addTypenameDocumentTransform: sizes.addTypenameDocumentTransform
      ? getDocumentTransformCacheSizes(
          sizes.addTypenameDocumentTransform,
          limits
        )
      : null,
    inMemoryCache: {
      maybeBroadcastWatch: getCacheSize(
        "inMemoryCache.maybeBroadcastWatch",
        sizes.inMemoryCache?.maybeBroadcastWatch,
        limits
      ),
      executeSelectionSet: getCacheSize(
        "inMemoryCache.executeSelectionSet",
        sizes.inMemoryCache?.executeSelectionSet,
        limits
      ),
      executeSubSelectedArray: getCacheSize(
        "inMemoryCache.executeSubSelectedArray",
        sizes.inMemoryCache?.executeSubSelectedArray,
        limits
      ),
    },
  };
}
