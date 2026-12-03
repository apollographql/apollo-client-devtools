# Changelog

## 4.27.1

### Patch Changes

- [#1926](https://github.com/apollographql/apollo-client-devtools/pull/1926) [`07724c6`](https://github.com/apollographql/apollo-client-devtools/commit/07724c6ca357b668678ab9e61bf6def5b2e22164) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.27.0

### Minor Changes

- [#1919](https://github.com/apollographql/apollo-client-devtools/pull/1919) [`012dc33`](https://github.com/apollographql/apollo-client-devtools/commit/012dc33e69948d9787d184ceba78229451464e03) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Improve the architecture of communication between content scripts and the devtools by creating ports for each connected client.

- [#1924](https://github.com/apollographql/apollo-client-devtools/pull/1924) [`e2ba03c`](https://github.com/apollographql/apollo-client-devtools/commit/e2ba03c08f6e04ef12f4960f5d3da0f37e9a0c67) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Show the suggestions in the tab rather than a modal.

### Patch Changes

- [#1920](https://github.com/apollographql/apollo-client-devtools/pull/1920) [`16a4b9c`](https://github.com/apollographql/apollo-client-devtools/commit/16a4b9cc4bd4d38c187a1039325a5294d8eddc4d) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Ensure queries started by the explorer are terminated on the client when the query finishes fetching the query data.

- [#1919](https://github.com/apollographql/apollo-client-devtools/pull/1919) [`012dc33`](https://github.com/apollographql/apollo-client-devtools/commit/012dc33e69948d9787d184ceba78229451464e03) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue where devtools might show a timeout error when no clients were connected.

- [#1920](https://github.com/apollographql/apollo-client-devtools/pull/1920) [`16a4b9c`](https://github.com/apollographql/apollo-client-devtools/commit/16a4b9cc4bd4d38c187a1039325a5294d8eddc4d) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix a memory leak that didn't clean up listeners for operations executed by the explorer tab.

- [#1923](https://github.com/apollographql/apollo-client-devtools/pull/1923) [`acf8f21`](https://github.com/apollographql/apollo-client-devtools/commit/acf8f212deddd811d210a20f92834ef35c40a5dc) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue where the devtools would disconnect from the client after in-app navigation using `history.pushState`/`replaceState`, or after navigating back to a page restored from the back/forward cache.

- [#1924](https://github.com/apollographql/apollo-client-devtools/pull/1924) [`e2ba03c`](https://github.com/apollographql/apollo-client-devtools/commit/e2ba03c08f6e04ef12f4960f5d3da0f37e9a0c67) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix outdated suggestions when the client is not found.

## 4.26.8

### Patch Changes

- [#1917](https://github.com/apollographql/apollo-client-devtools/pull/1917) [`c6e6bbf`](https://github.com/apollographql/apollo-client-devtools/commit/c6e6bbf54b6481368e54fc18aafcaeae0b86be2a) Thanks [@phryneas](https://github.com/phryneas)! - Avoid unneccesary propagation of internal registration event.

## 4.26.7

### Patch Changes

- [#1911](https://github.com/apollographql/apollo-client-devtools/pull/1911) [`552c353`](https://github.com/apollographql/apollo-client-devtools/commit/552c353cf14fd809346481c2f2d689b43c0414d0) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Use `MessageChannel` to communicate between the devtools and content scripts.

## 4.26.6

### Patch Changes

- [#1908](https://github.com/apollographql/apollo-client-devtools/pull/1908) [`7391c0d`](https://github.com/apollographql/apollo-client-devtools/commit/7391c0d1374fa9fe41d44c14645e693a67692de9) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

- [#1909](https://github.com/apollographql/apollo-client-devtools/pull/1909) [`b2f4abe`](https://github.com/apollographql/apollo-client-devtools/commit/b2f4abed08227150b53b1e3a587fbeee193c5b89) Thanks [@theluckystrike](https://github.com/theluckystrike)! - Fix schema introspection in the Explorer tab for clients created with `dataMasking: true`.

## 4.26.5

### Patch Changes

- [#1902](https://github.com/apollographql/apollo-client-devtools/pull/1902) [`e887d9a`](https://github.com/apollographql/apollo-client-devtools/commit/e887d9a9a3c9336312bbb9063c4abea12b01c683) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.26.4

### Patch Changes

- [#1899](https://github.com/apollographql/apollo-client-devtools/pull/1899) [`aea28a9`](https://github.com/apollographql/apollo-client-devtools/commit/aea28a9d18f4d8668ed7e43d56ff2fdddbf2804f) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.26.3

### Patch Changes

- [#1896](https://github.com/apollographql/apollo-client-devtools/pull/1896) [`cb8c0ec`](https://github.com/apollographql/apollo-client-devtools/commit/cb8c0ec68a8d8c5206b1e894fef0c5b97607d244) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.26.2

### Patch Changes

- [#1891](https://github.com/apollographql/apollo-client-devtools/pull/1891) [`a7bd3b3`](https://github.com/apollographql/apollo-client-devtools/commit/a7bd3b36d2dcbee22a8048547b7bbc66b855b34c) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.26.1

### Patch Changes

- [#1875](https://github.com/apollographql/apollo-client-devtools/pull/1875) [`d0a8116`](https://github.com/apollographql/apollo-client-devtools/commit/d0a811628ac4e90d9f78d2d6c8f20fe23a0fe080) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.26.0

### Minor Changes

- [#1797](https://github.com/apollographql/apollo-client-devtools/pull/1797) [`433e16c`](https://github.com/apollographql/apollo-client-devtools/commit/433e16c58ad9b7df78ab366690db49504b2f1cdc) Thanks [@gocamille](https://github.com/gocamille)! - Add support for inspecting clients in iframes.

### Patch Changes

- [#1865](https://github.com/apollographql/apollo-client-devtools/pull/1865) [`9faeb7c`](https://github.com/apollographql/apollo-client-devtools/commit/9faeb7cc523fcf81797f65911e599c5dc0a6726d) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.25.6

### Patch Changes

- [#1863](https://github.com/apollographql/apollo-client-devtools/pull/1863) [`13770e6`](https://github.com/apollographql/apollo-client-devtools/commit/13770e6007d194b9249a6dff224756acec81848c) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.25.5

### Patch Changes

- [#1856](https://github.com/apollographql/apollo-client-devtools/pull/1856) [`ebea2f0`](https://github.com/apollographql/apollo-client-devtools/commit/ebea2f0b04bb897e3653229eddc6867df1204e14) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.25.4

### Patch Changes

- [#1854](https://github.com/apollographql/apollo-client-devtools/pull/1854) [`d01c69b`](https://github.com/apollographql/apollo-client-devtools/commit/d01c69b2517780dbcd16014d5d52591e717b540e) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.25.3

### Patch Changes

- [#1847](https://github.com/apollographql/apollo-client-devtools/pull/1847) [`68e75a0`](https://github.com/apollographql/apollo-client-devtools/commit/68e75a0b5306b74a48908ab01fe195df13e9c6e0) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.25.2

### Patch Changes

- [#1836](https://github.com/apollographql/apollo-client-devtools/pull/1836) [`806b89c`](https://github.com/apollographql/apollo-client-devtools/commit/806b89c2cb9ce083af3f2476a4caab9a824c930a) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Due to the number of blank or low-quality issue submissions, GitHub issue links are no longer prefilled and link to the issues page.

## 4.25.1

### Patch Changes

- [#1840](https://github.com/apollographql/apollo-client-devtools/pull/1840) [`62f69b8`](https://github.com/apollographql/apollo-client-devtools/commit/62f69b8cede4d1f28c5947fcb47ef096d5d874bb) Thanks [@aramikuto](https://github.com/aramikuto)! - Fix bundling issue causing missing `@apollo/client/utilities` module error with Apollo Client v4.

## 4.25.0

### Minor Changes

- [#1800](https://github.com/apollographql/apollo-client-devtools/pull/1800) [`bd29a22`](https://github.com/apollographql/apollo-client-devtools/commit/bd29a2256758c3d42dcc144a855e6805fb9f7660) Thanks [@phryneas](https://github.com/phryneas)! - Wait to execute the introspection query for the "Explorer" tab until navigating to the "Explorer" tab for the first time.

### Patch Changes

- [#1800](https://github.com/apollographql/apollo-client-devtools/pull/1800) [`bd29a22`](https://github.com/apollographql/apollo-client-devtools/commit/bd29a2256758c3d42dcc144a855e6805fb9f7660) Thanks [@phryneas](https://github.com/phryneas)! - Execute queries initiated by the "Explorer" tab with an `errorPolicy` of `all` to prevent unhandled rejection errors when the query returned an error.

## 4.24.9

### Patch Changes

- [#1814](https://github.com/apollographql/apollo-client-devtools/pull/1814) [`ab5df3a`](https://github.com/apollographql/apollo-client-devtools/commit/ab5df3ab54a1fab3ab8ec00c5ddf818b82cd88b6) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.8

### Patch Changes

- [#1809](https://github.com/apollographql/apollo-client-devtools/pull/1809) [`b5f7e92`](https://github.com/apollographql/apollo-client-devtools/commit/b5f7e92f4e86f93159a135e4534c9a34b529d1e9) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.7

### Patch Changes

- [#1807](https://github.com/apollographql/apollo-client-devtools/pull/1807) [`35507c4`](https://github.com/apollographql/apollo-client-devtools/commit/35507c45fc2fe3c85c5c874b8735a4ec1edff2b9) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.6

### Patch Changes

- [#1805](https://github.com/apollographql/apollo-client-devtools/pull/1805) [`4797de5`](https://github.com/apollographql/apollo-client-devtools/commit/4797de5080c4ed147e4e45010da0dfd3304e8f7c) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.5

### Patch Changes

- [#1802](https://github.com/apollographql/apollo-client-devtools/pull/1802) [`ad7dd40`](https://github.com/apollographql/apollo-client-devtools/commit/ad7dd40fffaf4398500ec82a9fb55f627631f1ec) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.4

### Patch Changes

- [#1798](https://github.com/apollographql/apollo-client-devtools/pull/1798) [`cb7180e`](https://github.com/apollographql/apollo-client-devtools/commit/cb7180ebc27860c18511d8f3e75bf71668eb3347) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.3

### Patch Changes

- [#1792](https://github.com/apollographql/apollo-client-devtools/pull/1792) [`be56f27`](https://github.com/apollographql/apollo-client-devtools/commit/be56f2790fe5a261be291d5883be88b2dc7c31fb) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

- [#1793](https://github.com/apollographql/apollo-client-devtools/pull/1793) [`4980746`](https://github.com/apollographql/apollo-client-devtools/commit/49807468f75914e86aecb52a4cc81dd5d9c1aafa) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add a disclaimer in the GitHub issue template used when opening issues from devtools.

## 4.24.2

### Patch Changes

- [#1789](https://github.com/apollographql/apollo-client-devtools/pull/1789) [`d7375cd`](https://github.com/apollographql/apollo-client-devtools/commit/d7375cd69ddefa7fd4d7d6ba7694bf5d2be50d9e) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.1

### Patch Changes

- [#1787](https://github.com/apollographql/apollo-client-devtools/pull/1787) [`0c22c71`](https://github.com/apollographql/apollo-client-devtools/commit/0c22c71ead71f5a599a46a5231b52eb5166ae5e4) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.24.0

### Minor Changes

- [#1781](https://github.com/apollographql/apollo-client-devtools/pull/1781) [`9397223`](https://github.com/apollographql/apollo-client-devtools/commit/9397223b72b4aa439083ad2a42c04d8165e89e44) Thanks [@d--j](https://github.com/d--j)! - Upgrade Firefox manifest to V3, fix CSP errors

### Patch Changes

- [#1784](https://github.com/apollographql/apollo-client-devtools/pull/1784) [`091f212`](https://github.com/apollographql/apollo-client-devtools/commit/091f212b08364503b105c627d3d478b991e5a815) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.23.2

### Patch Changes

- [#1774](https://github.com/apollographql/apollo-client-devtools/pull/1774) [`4efa7f6`](https://github.com/apollographql/apollo-client-devtools/commit/4efa7f6ee325a5094696bbba36cb97341678124d) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.23.1

### Patch Changes

- [#1772](https://github.com/apollographql/apollo-client-devtools/pull/1772) [`02b8d91`](https://github.com/apollographql/apollo-client-devtools/commit/02b8d919c9f4173677f3280680e1f6f131b907b5) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.23.0

### Minor Changes

- [#1739](https://github.com/apollographql/apollo-client-devtools/pull/1739) [`ae9c13c`](https://github.com/apollographql/apollo-client-devtools/commit/ae9c13c71a6a0dcc34636fe3887e4c5a80cfd5f9) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add a new cache writes panel that tracks writes to the cache. The cache writes panel allows you to inspect the provided options and the a diff of how the cache write operation changed the cache.

## 4.22.4

### Patch Changes

- [#1763](https://github.com/apollographql/apollo-client-devtools/pull/1763) [`367b286`](https://github.com/apollographql/apollo-client-devtools/commit/367b286d2c382b059a19dd08b0ccf0bf0e865cc5) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.22.3

### Patch Changes

- [#1759](https://github.com/apollographql/apollo-client-devtools/pull/1759) [`eb24267`](https://github.com/apollographql/apollo-client-devtools/commit/eb242678b650c1ee19183e40a0eebc4815d5820b) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.22.2

### Patch Changes

- [#1756](https://github.com/apollographql/apollo-client-devtools/pull/1756) [`ae58b0f`](https://github.com/apollographql/apollo-client-devtools/commit/ae58b0f6a230bf1538e26945a0d0cfad68760297) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.22.1

### Patch Changes

- [#1753](https://github.com/apollographql/apollo-client-devtools/pull/1753) [`3203112`](https://github.com/apollographql/apollo-client-devtools/commit/3203112697e7c7fb2f79d621a123656f9465f6fa) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Upgrade depedencies

## 4.22.0

### Minor Changes

- [#1746](https://github.com/apollographql/apollo-client-devtools/pull/1746) [`674c17d`](https://github.com/apollographql/apollo-client-devtools/commit/674c17d358077029fadace7b2a76a48fd46a57ea) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Show a banner with a prompt to restart the page and the devtools instead of crashing the page when the extension can't communicate with the content scripts.

### Patch Changes

- [#1738](https://github.com/apollographql/apollo-client-devtools/pull/1738) [`e8bd39f`](https://github.com/apollographql/apollo-client-devtools/commit/e8bd39f52d9aa65ccd7afdf63532853ce527b451) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.11

### Patch Changes

- [#1745](https://github.com/apollographql/apollo-client-devtools/pull/1745) [`b0c047e`](https://github.com/apollographql/apollo-client-devtools/commit/b0c047ee812b9e70569a7ce8bee3af6a9c4ebf5e) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue where the devtools would sometimes be blank even though it shows as connected to a client.

- [#1743](https://github.com/apollographql/apollo-client-devtools/pull/1743) [`7b93734`](https://github.com/apollographql/apollo-client-devtools/commit/7b937345d9fa67c60e12197a2e49e1aad605e9c4) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Use the `chrome` namespace for `devtools` APIs to prepare for upcoming support for the global `browser` namespace for Chrome extensions which does not include `browser.devtools`.

## 4.21.10

### Patch Changes

- [#1735](https://github.com/apollographql/apollo-client-devtools/pull/1735) [`17cfb5d`](https://github.com/apollographql/apollo-client-devtools/commit/17cfb5dbbd2db44eb5de1dc5d1015d164184cdb1) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.9

### Patch Changes

- [#1730](https://github.com/apollographql/apollo-client-devtools/pull/1730) [`83210f7`](https://github.com/apollographql/apollo-client-devtools/commit/83210f77826bbbd87e38dc7af772dd72b97af738) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.8

### Patch Changes

- [#1728](https://github.com/apollographql/apollo-client-devtools/pull/1728) [`c66090b`](https://github.com/apollographql/apollo-client-devtools/commit/c66090b068d1b5c1f6b64ed43b5b8e2ba726e649) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.7

### Patch Changes

- [#1726](https://github.com/apollographql/apollo-client-devtools/pull/1726) [`c8544b5`](https://github.com/apollographql/apollo-client-devtools/commit/c8544b52569e7ed4c4c21de5a7ea2afb4a166eb0) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.6

### Patch Changes

- [#1724](https://github.com/apollographql/apollo-client-devtools/pull/1724) [`8a74f35`](https://github.com/apollographql/apollo-client-devtools/commit/8a74f351d6cf18dbb3ac2c5fe8ae389fd7de42c2) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.5

### Patch Changes

- [#1722](https://github.com/apollographql/apollo-client-devtools/pull/1722) [`f2d469e`](https://github.com/apollographql/apollo-client-devtools/commit/f2d469eecb58c76c237c72d96a835b26eb44b4bc) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue where executing a query in the explorer tab that returned errors would get stuck in the loading state indefinitely.

## 4.21.4

### Patch Changes

- [#1719](https://github.com/apollographql/apollo-client-devtools/pull/1719) [`ab5738b`](https://github.com/apollographql/apollo-client-devtools/commit/ab5738b608c8e1948f86d8d64729951367df1817) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.3

### Patch Changes

- [#1717](https://github.com/apollographql/apollo-client-devtools/pull/1717) [`5e2645a`](https://github.com/apollographql/apollo-client-devtools/commit/5e2645a306eb5a8bf6e13cb6853661b3d97e31f6) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.2

### Patch Changes

- [#1713](https://github.com/apollographql/apollo-client-devtools/pull/1713) [`0302538`](https://github.com/apollographql/apollo-client-devtools/commit/03025387eef2e08a457ae595e4be9bf66306a5e0) Thanks [@braineo](https://github.com/braineo)! - fix calling client.stop twice causing app crashing by checking if handler exist before sending tab command

## 4.21.1

### Patch Changes

- [#1711](https://github.com/apollographql/apollo-client-devtools/pull/1711) [`c0f4446`](https://github.com/apollographql/apollo-client-devtools/commit/c0f444612cbcc2b7f6350ca101fd98d1971d614f) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.21.0

### Minor Changes

- [#1607](https://github.com/apollographql/apollo-client-devtools/pull/1607) [`b935cf8`](https://github.com/apollographql/apollo-client-devtools/commit/b935cf8c933493e692a42158df0bc5a86ec52bd5) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add a memory panel to monitor internal Apollo Client caches.

### Patch Changes

- [#1708](https://github.com/apollographql/apollo-client-devtools/pull/1708) [`7d0faf6`](https://github.com/apollographql/apollo-client-devtools/commit/7d0faf6fc9fdcfa8504693d1bbc484fc9295a4d9) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix reported extension version number in the settings modal

## 4.20.2

### Patch Changes

- [#1703](https://github.com/apollographql/apollo-client-devtools/pull/1703) [`88ef65d`](https://github.com/apollographql/apollo-client-devtools/commit/88ef65da572126b0e4ebc001d4ff5e4400d2b2b4) Thanks [@jerelmiller](https://github.com/jerelmiller)! - add error codes for new Apollo Client version

## 4.20.1

## 4.20.0

### Minor Changes

- [#1693](https://github.com/apollographql/apollo-client-devtools/pull/1693) [`bd953e0`](https://github.com/apollographql/apollo-client-devtools/commit/bd953e0e66ad37eb57a7c3e2297ea5583534a538) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add support for `@apollo/client` 4.0.

### Patch Changes

- [#1693](https://github.com/apollographql/apollo-client-devtools/pull/1693) [`bd953e0`](https://github.com/apollographql/apollo-client-devtools/commit/bd953e0e66ad37eb57a7c3e2297ea5583534a538) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Ensure `SerializedApolloError.graphqlErrors` falls back to an empty array if its value is set to `null` to prevent GraphQL errors.

## 4.19.13

### Patch Changes

- [#1667](https://github.com/apollographql/apollo-client-devtools/pull/1667) [`05e063b`](https://github.com/apollographql/apollo-client-devtools/commit/05e063bc0b6ff9cddd8ee3f784dc83447f584669) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.19.12

### Patch Changes

- [#1660](https://github.com/apollographql/apollo-client-devtools/pull/1660) [`205ca9d`](https://github.com/apollographql/apollo-client-devtools/commit/205ca9dfce2862eb5211af8e3db72f6ee7cdf693) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.19.11

### Patch Changes

- [#1654](https://github.com/apollographql/apollo-client-devtools/pull/1654) [`6e352d8`](https://github.com/apollographql/apollo-client-devtools/commit/6e352d8d91f29a898681d23347b31d94c7c342d6) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.19.10

### Patch Changes

- [#1652](https://github.com/apollographql/apollo-client-devtools/pull/1652) [`2f1068f`](https://github.com/apollographql/apollo-client-devtools/commit/2f1068fd22cd58a62be736a62c85fe09dba8c514) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

- [#1647](https://github.com/apollographql/apollo-client-devtools/pull/1647) [`7aecc19`](https://github.com/apollographql/apollo-client-devtools/commit/7aecc19a9dd993caa2904f505eebbb709e312254) Thanks [@Killian-Aidalinfo](https://github.com/Killian-Aidalinfo)! - Make the background script persistent in Firefox extension to address an issue where the devtools would disconnect periodically.

## 4.19.9

### Patch Changes

- [#1649](https://github.com/apollographql/apollo-client-devtools/pull/1649) [`7cdba68`](https://github.com/apollographql/apollo-client-devtools/commit/7cdba683c6767aff1781298abcf9107d387e43d8) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.19.8

### Patch Changes

- [#1642](https://github.com/apollographql/apollo-client-devtools/pull/1642) [`1152790`](https://github.com/apollographql/apollo-client-devtools/commit/115279099f55a0b2fa0a688fc9384fa48dbf953e) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.19.7

### Patch Changes

- [#1630](https://github.com/apollographql/apollo-client-devtools/pull/1630) [`891821c`](https://github.com/apollographql/apollo-client-devtools/commit/891821cff2d8264276059914598abc192909b896) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.15

### Patch Changes

- [#1581](https://github.com/apollographql/apollo-client-devtools/pull/1581) [`3682b92`](https://github.com/apollographql/apollo-client-devtools/commit/3682b9298a8e2497f73b9f9a9cd4576a35b8e54b) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.14

### Patch Changes

- [#1573](https://github.com/apollographql/apollo-client-devtools/pull/1573) [`8a57f17`](https://github.com/apollographql/apollo-client-devtools/commit/8a57f171dc286701607e570ff076e38d2dbf292d) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.13

### Patch Changes

- [#1568](https://github.com/apollographql/apollo-client-devtools/pull/1568) [`79a08e9`](https://github.com/apollographql/apollo-client-devtools/commit/79a08e9ea71d718874fa86f09ead5f14bdeca799) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.12

### Patch Changes

- [#1566](https://github.com/apollographql/apollo-client-devtools/pull/1566) [`6ccc20e`](https://github.com/apollographql/apollo-client-devtools/commit/6ccc20ec3f72afba23f0b6f3cb605d0ef3ba1a33) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.11

### Patch Changes

- [#1560](https://github.com/apollographql/apollo-client-devtools/pull/1560) [`4af3744`](https://github.com/apollographql/apollo-client-devtools/commit/4af374445174b6a3901ca616fc815b149513931d) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.10

### Patch Changes

- [#1555](https://github.com/apollographql/apollo-client-devtools/pull/1555) [`6e01171`](https://github.com/apollographql/apollo-client-devtools/commit/6e01171948bdee740f6195de52f753129c5a2ec8) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.9

### Patch Changes

- [#1538](https://github.com/apollographql/apollo-client-devtools/pull/1538) [`c8a8f2f`](https://github.com/apollographql/apollo-client-devtools/commit/c8a8f2f386d3e75b39d204533e51e7e9dbe1bc80) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue when serializing an `ApolloError` where clientErrors or protocolErrors is undefined.

- [#1538](https://github.com/apollographql/apollo-client-devtools/pull/1538) [`c8a8f2f`](https://github.com/apollographql/apollo-client-devtools/commit/c8a8f2f386d3e75b39d204533e51e7e9dbe1bc80) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue where a page refresh would sometimes cause an error to be displayed in the devtools related to store resets.

## 4.18.8

### Patch Changes

- [#1536](https://github.com/apollographql/apollo-client-devtools/pull/1536) [`fe039a0`](https://github.com/apollographql/apollo-client-devtools/commit/fe039a071b02ee8155d185a1a511dc9d07e1339c) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue where refreshing the page would sometimes cause client data to stop updating.

## 4.18.7

### Patch Changes

- [#1508](https://github.com/apollographql/apollo-client-devtools/pull/1508) [`d408d7f`](https://github.com/apollographql/apollo-client-devtools/commit/d408d7fe902a049dce810a73c4c06a1e16192e6f) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.6

### Patch Changes

- [#1505](https://github.com/apollographql/apollo-client-devtools/pull/1505) [`4fc4f78`](https://github.com/apollographql/apollo-client-devtools/commit/4fc4f78d5be9edace8c77c3380158b9be95c5402) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.5

### Patch Changes

- [#1502](https://github.com/apollographql/apollo-client-devtools/pull/1502) [`220f57f`](https://github.com/apollographql/apollo-client-devtools/commit/220f57f6a8dde7d00a7fbbfcc9cd1d0359df45b3) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.4

### Patch Changes

- [#1494](https://github.com/apollographql/apollo-client-devtools/pull/1494) [`4474f85`](https://github.com/apollographql/apollo-client-devtools/commit/4474f85adc18276fbd292c4056a1b780e195792f) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.18.3

### Patch Changes

- [#1488](https://github.com/apollographql/apollo-client-devtools/pull/1488) [`3a26412`](https://github.com/apollographql/apollo-client-devtools/commit/3a264120cdd8f986d1c6382d2d67da57219b92af) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Always JSON serialize payloads sent from the injected script to avoid issues cloning irregular objects in client data.

## 4.18.2

### Patch Changes

- [#1481](https://github.com/apollographql/apollo-client-devtools/pull/1481) [`d065fca`](https://github.com/apollographql/apollo-client-devtools/commit/d065fcac046b9967144bb532f8815006e7a20e85) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue serializing cache data for the queries tab when the cache contains irregular data.

## 4.18.1

### Patch Changes

- [#1459](https://github.com/apollographql/apollo-client-devtools/pull/1459) [`b4a600b`](https://github.com/apollographql/apollo-client-devtools/commit/b4a600b6c6e300fa738adc96c8faeecc2b8981e6) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Show a loading indicator when the extension is loading client data.

- [#1459](https://github.com/apollographql/apollo-client-devtools/pull/1459) [`b4a600b`](https://github.com/apollographql/apollo-client-devtools/commit/b4a600b6c6e300fa738adc96c8faeecc2b8981e6) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Show an error screen if an error occurs while getting client data. This will provide a helpful suggestion with a link to open a prefilled GitHub issue with the error that occurred.

## 4.18.0

### Minor Changes

- [#1473](https://github.com/apollographql/apollo-client-devtools/pull/1473) [`1d622c4`](https://github.com/apollographql/apollo-client-devtools/commit/1d622c4818748351d548dc02c1ec5f0e75562b70) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add a search input to the "Queries" and "Mutations" tabs that filters the list of operations.

## 4.17.6

### Patch Changes

- [#1470](https://github.com/apollographql/apollo-client-devtools/pull/1470) [`55a48f4`](https://github.com/apollographql/apollo-client-devtools/commit/55a48f45b1408c9e915fcd9c2a125adbb8800aa9) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.17.5

### Patch Changes

- [#1468](https://github.com/apollographql/apollo-client-devtools/pull/1468) [`6e5bd5d`](https://github.com/apollographql/apollo-client-devtools/commit/6e5bd5d6550bd01f4189f0d60881d41581234fda) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.17.4

### Patch Changes

- [#1466](https://github.com/apollographql/apollo-client-devtools/pull/1466) [`8fefdf9`](https://github.com/apollographql/apollo-client-devtools/commit/8fefdf9e92658eba71d3325a41628401f50df8ff) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.17.3

### Patch Changes

- [#1461](https://github.com/apollographql/apollo-client-devtools/pull/1461) [`36cd3bb`](https://github.com/apollographql/apollo-client-devtools/commit/36cd3bb30750401d52edcfd0baab506f26ed694a) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Create a universal message bridge to handle both actor and rpc messages.

- [#1460](https://github.com/apollographql/apollo-client-devtools/pull/1460) [`4a58340`](https://github.com/apollographql/apollo-client-devtools/commit/4a5834064e64724589b2922b72a1e72dcffdf196) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Remove unneeded initialization message to determine if page had a client instance.

- [#1460](https://github.com/apollographql/apollo-client-devtools/pull/1460) [`4a58340`](https://github.com/apollographql/apollo-client-devtools/commit/4a5834064e64724589b2922b72a1e72dcffdf196) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue when disconnecting from the client that would show stale data until reconnected.

## 4.17.2

### Patch Changes

- [#1456](https://github.com/apollographql/apollo-client-devtools/pull/1456) [`d49777f`](https://github.com/apollographql/apollo-client-devtools/commit/d49777fde348e8697fbf7ccb3f59e99bf2e01ce8) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

- [#1458](https://github.com/apollographql/apollo-client-devtools/pull/1458) [`7bebb72`](https://github.com/apollographql/apollo-client-devtools/commit/7bebb7214314c450cabf447f91855a9c8a4d9df9) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix serialization of functions in context

## 4.17.1

### Patch Changes

- [#1454](https://github.com/apollographql/apollo-client-devtools/pull/1454) [`837779a`](https://github.com/apollographql/apollo-client-devtools/commit/837779a35f89834c657fce4f94cf163e7a19024b) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue where data would sometimes disappear a few seconds after refreshing the page with no way to recover the data afterward.

## 4.17.0

### Minor Changes

- [#1418](https://github.com/apollographql/apollo-client-devtools/pull/1418) [`ce416bd`](https://github.com/apollographql/apollo-client-devtools/commit/ce416bdf7447bef75edca14a256e59bad8740cf8) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add support for inspecting multiple clients. When multiple clients connect to devtools, you can select which to inspect. When combined with Apollo Client [3.11](https://github.com/apollographql/apollo-client/releases/tag/v3.11.0), you can provide a custom name using the new `devtools` option.

  ```js
  new ApolloClient({
    devtools: {
      enabled: true,
      name: "My Custom Client",
    },
  });
  ```

### Patch Changes

- [#1447](https://github.com/apollographql/apollo-client-devtools/pull/1447) [`c223f14`](https://github.com/apollographql/apollo-client-devtools/commit/c223f140e79a479252cbc8ec60c74fcc08062d67) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.16.1

### Patch Changes

- [#1444](https://github.com/apollographql/apollo-client-devtools/pull/1444) [`e1214ff`](https://github.com/apollographql/apollo-client-devtools/commit/e1214ff16ece43f53669a32f4430c4588f0d8657) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.16.0

### Minor Changes

- [#1429](https://github.com/apollographql/apollo-client-devtools/pull/1429) [`267ab0d`](https://github.com/apollographql/apollo-client-devtools/commit/267ab0d1d946a2538532a08b6775030be6ecfdc2) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Show the loading status and any defined errors on queries and mutations both in the sidebar and the main panel.

### Patch Changes

- [#1429](https://github.com/apollographql/apollo-client-devtools/pull/1429) [`267ab0d`](https://github.com/apollographql/apollo-client-devtools/commit/267ab0d1d946a2538532a08b6775030be6ecfdc2) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Select the first query/mutation if the current query/mutation is no longer active.

## 4.15.7

### Patch Changes

- [#1441](https://github.com/apollographql/apollo-client-devtools/pull/1441) [`553866d`](https://github.com/apollographql/apollo-client-devtools/commit/553866d325a73e7727434aada0f8517f6e360c34) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.15.6

### Patch Changes

- [#1433](https://github.com/apollographql/apollo-client-devtools/pull/1433) [`9e76075`](https://github.com/apollographql/apollo-client-devtools/commit/9e760759d5ac1297dd48484cc895667985b82254) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.15.5

### Patch Changes

- [#1430](https://github.com/apollographql/apollo-client-devtools/pull/1430) [`8fc5f3c`](https://github.com/apollographql/apollo-client-devtools/commit/8fc5f3c482c15a1df2d2a9bb8afc4e67eec87c31) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.15.4

### Patch Changes

- [#1426](https://github.com/apollographql/apollo-client-devtools/pull/1426) [`73e7755`](https://github.com/apollographql/apollo-client-devtools/commit/73e775584dfcd37ae479fbc5c0ffe4148ab6a203) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Make creating an issue more prominent in the client not found modal by adding a tertiary "Create an issue" button and adding a sentence linking to an issue in the intro paragraph.

## 4.15.3

### Patch Changes

- [#1421](https://github.com/apollographql/apollo-client-devtools/pull/1421) [`7e4c871`](https://github.com/apollographql/apollo-client-devtools/commit/7e4c87117c1b74a7704fce4bde5e77860c68f071) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.15.2

### Patch Changes

- [#1415](https://github.com/apollographql/apollo-client-devtools/pull/1415) [`b2e96fd`](https://github.com/apollographql/apollo-client-devtools/commit/b2e96fdc1bf528afa670e59c749082fa9a76d38d) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.15.1

### Patch Changes

- [#1409](https://github.com/apollographql/apollo-client-devtools/pull/1409) [`2b4ffcf`](https://github.com/apollographql/apollo-client-devtools/commit/2b4ffcf6e1d456ebb509e54a5971dddb7685c7f9) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Refactor away some redundancy on starting/cancelling the request interval to get client data from the devtools scripts.

- [#1409](https://github.com/apollographql/apollo-client-devtools/pull/1409) [`2b4ffcf`](https://github.com/apollographql/apollo-client-devtools/commit/2b4ffcf6e1d456ebb509e54a5971dddb7685c7f9) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Clear the data on screen when the client is no longer connected to the devtools.

- [#1413](https://github.com/apollographql/apollo-client-devtools/pull/1413) [`9157cd2`](https://github.com/apollographql/apollo-client-devtools/commit/9157cd2eeb05976c21163ae74e2efbbcd4c60bdd) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue where messages sent via the `window` adapter could be echoed back to the sender.

## 4.15.0

### Minor Changes

- [#1394](https://github.com/apollographql/apollo-client-devtools/pull/1394) [`84a9634`](https://github.com/apollographql/apollo-client-devtools/commit/84a963462291b78efc021620de58649c817ef194) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add forward and back buttons to the cache tab to navigate the history of cache entries you've visited.

- [#1395](https://github.com/apollographql/apollo-client-devtools/pull/1395) [`59a4500`](https://github.com/apollographql/apollo-client-devtools/commit/59a450008d3562c17ad91ff1553fb8be2cdb50dd) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add an options tab when viewing a query to see the options set for that query.

### Patch Changes

- [#1407](https://github.com/apollographql/apollo-client-devtools/pull/1407) [`0e4600f`](https://github.com/apollographql/apollo-client-devtools/commit/0e4600f56c1736d75df59b972fd98048f333f809) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Make `window.__APOLLO_CLIENT__` configurable so it can be redefined.

- [#1389](https://github.com/apollographql/apollo-client-devtools/pull/1389) [`526a5d2`](https://github.com/apollographql/apollo-client-devtools/commit/526a5d293c8901f12b9458687aeab25d145b8c20) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Remove unneeded setup/teardown of message forwarding in the panel and instead only setup the forwarding once.

- [#1392](https://github.com/apollographql/apollo-client-devtools/pull/1392) [`c9764ea`](https://github.com/apollographql/apollo-client-devtools/commit/c9764ea3611d10299e85ffa13603b1875fdce08e) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Remove some redundant logic for connecting to the client instance from the devtools.

- [#1391](https://github.com/apollographql/apollo-client-devtools/pull/1391) [`6d880dd`](https://github.com/apollographql/apollo-client-devtools/commit/6d880dd6dc0d6f6fbb735bea53f592914e9ca113) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Use browser.devtools.network to detect page navigation

## 4.14.2

### Patch Changes

- [#1404](https://github.com/apollographql/apollo-client-devtools/pull/1404) [`abf38d3`](https://github.com/apollographql/apollo-client-devtools/commit/abf38d34f2639f37b369d191504449e67c403f1b) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Reintroduce change to automatically reconnect the ports when they disconnect.

## 4.14.1

### Patch Changes

- [#1397](https://github.com/apollographql/apollo-client-devtools/pull/1397) [`11a77fb`](https://github.com/apollographql/apollo-client-devtools/commit/11a77fb5d80a024c401c828c1dad2d972d105377) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Revert change to automatically reconnect ports from [#1390](https://github.com/apollographql/apollo-client-devtools/pull/1390)

- [#1398](https://github.com/apollographql/apollo-client-devtools/pull/1398) [`bd5c0d0`](https://github.com/apollographql/apollo-client-devtools/commit/bd5c0d051c70f154f0f2acfdd768d77f1bb0d1a2) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Revert change that pushes events rather than polls for them. Reverts [#1379](https://github.com/apollographql/apollo-client-devtools/pull/1379)

## 4.14.0

### Minor Changes

- [#1379](https://github.com/apollographql/apollo-client-devtools/pull/1379) [`eacfbef`](https://github.com/apollographql/apollo-client-devtools/commit/eacfbefe16021c0fa58e6df456405aba4c4f3fec) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Push data from the client to devtools instead of polling for changes.

### Patch Changes

- [#1390](https://github.com/apollographql/apollo-client-devtools/pull/1390) [`3b0f0ea`](https://github.com/apollographql/apollo-client-devtools/commit/3b0f0ea31fb1b9ed420b1730a233d9326fbcb7f3) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Automatically reconnect the ports when they disconnect.

- [#1379](https://github.com/apollographql/apollo-client-devtools/pull/1379) [`eacfbef`](https://github.com/apollographql/apollo-client-devtools/commit/eacfbefe16021c0fa58e6df456405aba4c4f3fec) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Clear the data on screen when the client is no longer connected to the devtools.

## 4.13.1

### Patch Changes

- [#1378](https://github.com/apollographql/apollo-client-devtools/pull/1378) [`02e6fba`](https://github.com/apollographql/apollo-client-devtools/commit/02e6fbac34f37e6a55978f3fb60f320f16d433ce) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix intermittent issue where data would not show up in the devtools after refreshing the page while the Apollo devtools panel is open.

- [#1375](https://github.com/apollographql/apollo-client-devtools/pull/1375) [`7267351`](https://github.com/apollographql/apollo-client-devtools/commit/7267351b1537684b57bea95d9699890e7399e83d) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Use `Object.defineProperty` to register legacy clients to avoid the need to search for the client in a loop in initialization.

## 4.13.0

### Minor Changes

- [#1373](https://github.com/apollographql/apollo-client-devtools/pull/1373) [`23a8cf6`](https://github.com/apollographql/apollo-client-devtools/commit/23a8cf655043468c941c144e226c5a0b44fe3b19) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Show connected Apollo Client version in the devtools. Hovering over the version gives you the release notes for that version, or the pull request information if its a snapshot release.

## 4.12.4

### Patch Changes

- [#1370](https://github.com/apollographql/apollo-client-devtools/pull/1370) [`a51a5fb`](https://github.com/apollographql/apollo-client-devtools/commit/a51a5fbe24ce56045eabde0d4af01023754eb318) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.12.3

### Patch Changes

- [#1362](https://github.com/apollographql/apollo-client-devtools/pull/1362) [`72b181e`](https://github.com/apollographql/apollo-client-devtools/commit/72b181ea8c65d2e9e4e23a9e3e12f2178d8339d7) Thanks [@hehaijin](https://github.com/hehaijin)! - Remove schema data from client message to devtool

## 4.12.2

### Patch Changes

- [#1360](https://github.com/apollographql/apollo-client-devtools/pull/1360) [`e922d83`](https://github.com/apollographql/apollo-client-devtools/commit/e922d8320d2712cef74b0d43702545a9b5880f61) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Revert some changes to the list styles that made the text feel huge

## 4.12.1

### Patch Changes

- [`1a2c62a`](https://github.com/apollographql/apollo-client-devtools/commit/1a2c62a7e15969c808df63ae34d4cc9db44fc790) Thanks [@github-actions[bot]](https://github.com/github-actions%5Bbot%5D)! - add error codes for new Apollo Client version

## 4.12.0

### Minor Changes

- [#1348](https://github.com/apollographql/apollo-client-devtools/pull/1348) [`3aba499`](https://github.com/apollographql/apollo-client-devtools/commit/3aba499608743290edb6a9a80cebae7783218700) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add a new button that makes it easier to report an issue in GitHub from the devtools.

### Patch Changes

- [#1349](https://github.com/apollographql/apollo-client-devtools/pull/1349) [`06a0b5a`](https://github.com/apollographql/apollo-client-devtools/commit/06a0b5ae8caafa33767327fb207e552e57dced59) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix some design issues to match latest design implementation

- [#1352](https://github.com/apollographql/apollo-client-devtools/pull/1352) [`2761ff3`](https://github.com/apollographql/apollo-client-devtools/commit/2761ff3b21e14fea3da89fc588c7892b33e6e8eb) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Schedule next request to get client data only after the previous one had finished.

- [#1353](https://github.com/apollographql/apollo-client-devtools/pull/1353) [`7da5963`](https://github.com/apollographql/apollo-client-devtools/commit/7da59635da78f3ef7eea9473c50e723735b8d17c) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Reduce bundle size of error codes by creating a lookup of unique error codes.

## 4.11.6

### Patch Changes

- [#1346](https://github.com/apollographql/apollo-client-devtools/pull/1346) [`0d851a2`](https://github.com/apollographql/apollo-client-devtools/commit/0d851a2a924d524aed6f084b988ea70b3515a856) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.11.5

### Patch Changes

- [#1339](https://github.com/apollographql/apollo-client-devtools/pull/1339) [`6df9b7d`](https://github.com/apollographql/apollo-client-devtools/commit/6df9b7d2a1e4236eeabbc2e39f9db91da5e77193) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

- [#1335](https://github.com/apollographql/apollo-client-devtools/pull/1335) [`62e8bd6`](https://github.com/apollographql/apollo-client-devtools/commit/62e8bd6789f78b5c8b8ed962411677c2c8de53b6) Thanks [@hehaijin](https://github.com/hehaijin)! - Fixed a memory leak issue with devtools

## 4.11.4

### Patch Changes

- [#1330](https://github.com/apollographql/apollo-client-devtools/pull/1330) [`4a60d00`](https://github.com/apollographql/apollo-client-devtools/commit/4a60d00b5549bb00899e28a0733fac82c7bd8d4c) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.11.3

### Patch Changes

- [#1321](https://github.com/apollographql/apollo-client-devtools/pull/1321) [`4a1fd6a`](https://github.com/apollographql/apollo-client-devtools/commit/4a1fd6a8431b7936c7aac0f69c9a04748fb1e37c) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.11.2

### Patch Changes

- [#1313](https://github.com/apollographql/apollo-client-devtools/pull/1313) [`84fb904`](https://github.com/apollographql/apollo-client-devtools/commit/84fb9041024bd16aa03bfb726404eac6c482f0f9) Thanks [@phryneas](https://github.com/phryneas)! - add error codes for new Apollo Client version

## 4.11.1

### Patch Changes

- [#1303](https://github.com/apollographql/apollo-client-devtools/pull/1303) [`df0d242`](https://github.com/apollographql/apollo-client-devtools/commit/df0d242edb9d4eb7ae81eee1c47572e52afe44ff) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue where terminating the client by calling `.stop` would not disconnect it from devtools making it difficult to track newly created clients.

## 4.11.0

### Minor Changes

- [#1286](https://github.com/apollographql/apollo-client-devtools/pull/1286) [`11309f3`](https://github.com/apollographql/apollo-client-devtools/commit/11309f341b28d3b51299ef4a23f1201d4613b3eb) Thanks [@phryneas](https://github.com/phryneas)! - Change transpilation target to create a smaller and more modern DevTools build.

## 4.10.1

### Patch Changes

- [#1287](https://github.com/apollographql/apollo-client-devtools/pull/1287) [`052f242`](https://github.com/apollographql/apollo-client-devtools/commit/052f24239376987b31778999dc3d98036ba38cf0) Thanks [@phryneas](https://github.com/phryneas)! - Move access to the `gql` helper into the background worker to reduce size of injected JavaScript.

## 4.10.0

### Minor Changes

- [#1281](https://github.com/apollographql/apollo-client-devtools/pull/1281) [`badb1f9`](https://github.com/apollographql/apollo-client-devtools/commit/badb1f9c72d05c1badebd94826064f810c21afb0) Thanks [@phryneas](https://github.com/phryneas)! - Add the ability for devtools to provide full error and log messages without the need to need to call `loadDevMessages` or `loadErrorMessages`.

### Patch Changes

- [#1293](https://github.com/apollographql/apollo-client-devtools/pull/1293) [`e417490`](https://github.com/apollographql/apollo-client-devtools/commit/e41749095dcc7a0a18b3ad1a672e0e593e9bc393) Thanks [@github-actions](https://github.com/apps/github-actions)! - add error codes for new Apollo Client version

## 4.9.1

### Patch Changes

- [#1278](https://github.com/apollographql/apollo-client-devtools/pull/1278) [`e886145`](https://github.com/apollographql/apollo-client-devtools/commit/e8861451a854722cfe3983306597ee6e32e4b9ee) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix issue with error serialization when sending an error back through the message passing system. Unfortunately the raw error instance was lost in this process. This fix retains the error message when sending error messages in rpc calls.

## 4.9.0

### Minor Changes

- [#1256](https://github.com/apollographql/apollo-client-devtools/pull/1256) [`28140d8`](https://github.com/apollographql/apollo-client-devtools/commit/28140d87bf0040a4d8d12f7ef1353e31657b0faf) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Introduce rpc utilities to communicate between the extension scripts. Migrate the call to get client data into the devtools to use the rpc utilities.

## 4.8.3

### Patch Changes

- [#1264](https://github.com/apollographql/apollo-client-devtools/pull/1264) [`66c05ae`](https://github.com/apollographql/apollo-client-devtools/commit/66c05ae4cc7231000769e8269e2987ba48c7a779) Thanks [@phryneas](https://github.com/phryneas)! - Enable "@typescript-eslint/consistent-type-imports" lint rule

- [#1265](https://github.com/apollographql/apollo-client-devtools/pull/1265) [`df5300f`](https://github.com/apollographql/apollo-client-devtools/commit/df5300f245b82e6efc15f616724874fbbb0b8a2d) Thanks [@phryneas](https://github.com/phryneas)! - Use relative-CI to monitor build artefact sizes

- [#1268](https://github.com/apollographql/apollo-client-devtools/pull/1268) [`4c98879`](https://github.com/apollographql/apollo-client-devtools/commit/4c98879162c918c5b90652609991a5a357ee4f63) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Revert change that removed JSON stringify on the entire set of client data. This is a followup to [#1259](https://github.com/apollographql/apollo-client-devtools/pull/1259) which only partially fixed the issue.

## 4.8.2

### Patch Changes

- [#1262](https://github.com/apollographql/apollo-client-devtools/pull/1262) [`122c3ee`](https://github.com/apollographql/apollo-client-devtools/commit/122c3ee883cf85078cee6efc31df63e5554c9147) Thanks [@phryneas](https://github.com/phryneas)! - prevent bundling Apollo Client in the hooks.js build

- [#1259](https://github.com/apollographql/apollo-client-devtools/pull/1259) [`de55e20`](https://github.com/apollographql/apollo-client-devtools/commit/de55e2079d17de4e6bdc67582d0a22e577294dfd) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix an issue when sending cache data from the browser to the extension. This was particularly problematic when the cache contained `URL` instances which are not cloneable via the [structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)

## 4.8.1

### Patch Changes

- [#1245](https://github.com/apollographql/apollo-client-devtools/pull/1245) [`cb22c6f`](https://github.com/apollographql/apollo-client-devtools/commit/cb22c6f11b0a7bbd5dd997b9f9e846ae23c6cfbc) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Don't `JSON.stringify` the Apollo Client instance data before sending it in the message payload when communicating between the various parts of the devtools extension. This was mostly redundant since message passing already relies on the [structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm).

- [#1249](https://github.com/apollographql/apollo-client-devtools/pull/1249) [`a36f59d`](https://github.com/apollographql/apollo-client-devtools/commit/a36f59dc5b2db8a17e1d21cac11139c6d3aa3736) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Merge the tabRelay script with the tab script by extracting the body of the Promise callback into tab.ts. This behavior was no longer needed.

## 4.8.0

### Minor Changes

- [#1232](https://github.com/apollographql/apollo-client-devtools/pull/1232) [`8ce6fef`](https://github.com/apollographql/apollo-client-devtools/commit/8ce6fef50589f1e5c8d200c631c722772a692082) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Changes the tab injection mechanism for better compatibility with websites that might have issues with hydration mismatches when using the old injection mechanism.

## 4.7.0

### Minor Changes

- [#1226](https://github.com/apollographql/apollo-client-devtools/pull/1226) [`7c89199`](https://github.com/apollographql/apollo-client-devtools/commit/7c8919966653a5ec894dc6bd3ae835c6a1eb49c6) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Rework the message passing between all areas of the devtools to provide more stability. In particular, the message passing has changed in the following ways:

  - All messages now contain a `source` property set to `apollo-client-devtools`. This avoids potential clashes with events emitted from `window` that had nothing to do with the devtools. This also means that apps or other utilities that listen to messages on `window` know where the message originates.
  - Strengthen the relationship in the background scripts between the tab and devtools ports.
  - Add much better type safety for all messages sent through the various areas of the devtools.

### Patch Changes

- [#1228](https://github.com/apollographql/apollo-client-devtools/pull/1228) [`41db9be`](https://github.com/apollographql/apollo-client-devtools/commit/41db9be7a6bdedf2be42014ce52551aa58b7a47a) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Enable strict tsconfig

## 4.6.0

### Minor Changes

- [#1225](https://github.com/apollographql/apollo-client-devtools/pull/1225) [`b63c467`](https://github.com/apollographql/apollo-client-devtools/commit/b63c467aa7751e69cffc5a9650c827d5271fe769) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Migrate the chrome extension to manifest v3.

## 4.5.0

### Minor Changes

- [#1220](https://github.com/apollographql/apollo-client-devtools/pull/1220) [`efcd415`](https://github.com/apollographql/apollo-client-devtools/commit/efcd415d926911bc855ffd15d25a04d18febe396) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Change the devtools behavior to always create a panel regardless of whether an Apollo Client instance can be found. This ensures the panel can at least be reached even if the inter-extension communiation is flaky, or our client detection mechanism is buggy. This should help alleviate the large number of reports that the devtools is simply broken.

  To provide more helpful feedback during usage, status messages are now displayed to show that the devtools is acively trying to locate the client. When a client instance is not found, a helpful dialog is now shown with troubleshooting steps to try and help resolve the issue.

## 4.4.3

### Patch Changes

- [#1202](https://github.com/apollographql/apollo-client-devtools/pull/1202) [`a36a3b7`](https://github.com/apollographql/apollo-client-devtools/commit/a36a3b77b98ccfc3024ef862182df18391f5cb2e) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Remove action-hook-fired event that was triggered with nothing listening. This change meant that the `__actionHookForDevTools` callback did nothing. This has now been disabled to avoid adding an extra `onBroadcast` listener on the client.

## 4.4.2

### Patch Changes

- [#1198](https://github.com/apollographql/apollo-client-devtools/pull/1198) [`5d75744`](https://github.com/apollographql/apollo-client-devtools/commit/5d7574411f08da4605d3b53c16747adaaa13562c) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Stop broadcasting messages that aren't listened to by the extension.

  - `client-found`
  - `panel-open`
  - `panel-closed`

- [#1197](https://github.com/apollographql/apollo-client-devtools/pull/1197) [`7e9f4ec`](https://github.com/apollographql/apollo-client-devtools/commit/7e9f4ec48a82d78507e8f5b68672e65f4b03fded) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Fix font size of code blocks to match new Apollo design system.

## 4.4.1

### Patch Changes

- [#1194](https://github.com/apollographql/apollo-client-devtools/pull/1194) [`e3118d1`](https://github.com/apollographql/apollo-client-devtools/commit/e3118d1604c6e298118eadfd0de0eca3e530ad8e) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Use icons from new `@apollo/icons` package.

## 4.4.0

### Minor Changes

- [#1180](https://github.com/apollographql/apollo-client-devtools/pull/1180) [`3a5d8dd`](https://github.com/apollographql/apollo-client-devtools/commit/3a5d8dd3f688b452cefed66ee8d44dff4d8dfc00) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Update to new Apollo branding and color scheme. Includes layout improvements and reduces some information redundancy.

## 4.3.1

### Patch Changes

- [#1169](https://github.com/apollographql/apollo-client-devtools/pull/1169) [`5a36ab4`](https://github.com/apollographql/apollo-client-devtools/commit/5a36ab42c534ff750e1bbd697538b3c4f4925dfc) Thanks [@alessbell](https://github.com/alessbell)! - Revert change to script injection approach

## 4.3.0

### Minor Changes

- [#1164](https://github.com/apollographql/apollo-client-devtools/pull/1164) [`f57d124`](https://github.com/apollographql/apollo-client-devtools/commit/f57d124a7627cbdff25f4772416aee2dcefd8249) Thanks [@phryneas](https://github.com/phryneas)! - Change the tab script injection mechanism for better compatibility with websites that might see hydration mismatches with the old injection mechanism.

## 4.2.3

### Patch Changes

- [#1128](https://github.com/apollographql/apollo-client-devtools/pull/1128) [`576efe6`](https://github.com/apollographql/apollo-client-devtools/commit/576efe6f83f21b60af4ea2fbb3cd314fb677d283) Thanks [@alessbell](https://github.com/alessbell)! - Adds settings modal that displays the current devtools version with a link to the GitHub release page

- [#1097](https://github.com/apollographql/apollo-client-devtools/pull/1097) [`0c3e8ec`](https://github.com/apollographql/apollo-client-devtools/commit/0c3e8ec6f1a84a0e07995a55ca4d4f880576c600) Thanks [@alessbell](https://github.com/alessbell)! - Remove unused files `broadcastQueries.js` and `link.js`.

## 4.2.2

### Patch Changes

- [#1057](https://github.com/apollographql/apollo-client-devtools/pull/1057) [`4de261c`](https://github.com/apollographql/apollo-client-devtools/commit/4de261c1cba2b3fc9320d494db1156a27bb13f07) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Introduce Tailwind and begin migrating existing CSS.

## 4.2.1

### Patch Changes

- [#1091](https://github.com/apollographql/apollo-client-devtools/pull/1091) [`873cf88`](https://github.com/apollographql/apollo-client-devtools/commit/873cf88f72631d725c2bff914a9bb0ae6f90353d) Thanks [@alessbell](https://github.com/alessbell)! - Fixes [#817](https://github.com/apollographql/apollo-client-devtools/issues/817): icon for Apollo Client Devtools is missing in Firefox.

## 4.2.0

### Minor Changes

- [#1070](https://github.com/apollographql/apollo-client-devtools/pull/1070) [`8ff6f05`](https://github.com/apollographql/apollo-client-devtools/commit/8ff6f0578ae8ccc124601436ed8fb04b91837626) Thanks [@alessbell](https://github.com/alessbell)! - Removes [`apollo-link-state`](https://github.com/apollographql/apollo-link-state) support, which was deprecated in 2019.

### Patch Changes

- [#1072](https://github.com/apollographql/apollo-client-devtools/pull/1072) [`0d16b8e`](https://github.com/apollographql/apollo-client-devtools/commit/0d16b8e993b6905614b917920a9af39a90f84181) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Upgrade `@emotion/react` to v11.11.1 to get access to updated TypeScript types

- [#1073](https://github.com/apollographql/apollo-client-devtools/pull/1073) [`bc0cd51`](https://github.com/apollographql/apollo-client-devtools/commit/bc0cd51225d99b70e02dea6b67f50adfc3271371) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Upgrade to TypeScript v5

- [#1056](https://github.com/apollographql/apollo-client-devtools/pull/1056) [`ddaec3d`](https://github.com/apollographql/apollo-client-devtools/commit/ddaec3dbdbc8ede12dadca66a3c212cdd56dfca3) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Improve searching the cache by filtering the list of cache ids that match the search term and highlight the matched substring. This change removes the matching against the cache values as that was difficult to determine why a match occurred.

- [#1085](https://github.com/apollographql/apollo-client-devtools/pull/1085) [`61540a8`](https://github.com/apollographql/apollo-client-devtools/commit/61540a8f175de102102bf019c5ebce3eda99e212) Thanks [@alessbell](https://github.com/alessbell)! - Fix scrolling bug introduced when making sidebar expandable.

## 4.1.6

### Patch Changes

- [#947](https://github.com/apollographql/apollo-client-devtools/pull/947) [`41c5fa2`](https://github.com/apollographql/apollo-client-devtools/commit/41c5fa258e5998e03370cb1347b96017f4c0667f) Thanks [@MrDoomBringer](https://github.com/MrDoomBringer)! - Makes the sidebar resizable.

- [#1054](https://github.com/apollographql/apollo-client-devtools/pull/1054) [`ecb25f8`](https://github.com/apollographql/apollo-client-devtools/commit/ecb25f834a2482ac0a490d6305c0c4dd8fcab48c) Thanks [@jerelmiller](https://github.com/jerelmiller)! - Update color theme of areas that display JSON data such as variables and cache data to match the theme used to display GraphQL queries.

## 4.1.5

### Patch Changes

- [#745](https://github.com/apollographql/apollo-client-devtools/pull/745) [`d6cb6f4`](https://github.com/apollographql/apollo-client-devtools/commit/d6cb6f4bae183ed9320e6ee206c602a9e66b4c1a) Thanks [@renovate](https://github.com/apps/renovate)! - Bumps graphql dependency to v16

- [#1038](https://github.com/apollographql/apollo-client-devtools/pull/1038) [`72292ca`](https://github.com/apollographql/apollo-client-devtools/commit/72292ca7b0546266f2968837d815dfbf6c23ef42) Thanks [@phryneas](https://github.com/phryneas)! - Make the devtools <> client registration mechanism more robust. Also lays the groundwork for registering multiple Apollo Client instances in the future.

## 4.0.0 (2021-10-15)

- This release introduces a significant functionality change: [GraphiQL](https://github.com/graphql/graphiql) and [GraphiQL Explorer](https://github.com/OneGraph/graphiql-explorer) have been removed and replaced with an embedded version of [Apollo Studio's Explorer](https://www.apollographql.com/studio/develop). This means many of the more advanced features of Apollo Studio's Explorer are now available to run against your application's defined GraphQL endpoint, all from the comfort of a browser devtools panel. This change does not require you to have a Studio account and all existing GraphiQL / GraphiQL Explorer functionality has been replicated.
  [@mayakoneval](https://github.com/mayakoneval) in [#660](https://github.com/apollographql/apollo-client-devtools/pull/660)

## 3.0.5 (2021-04-29)

- Fix issues caused by auto-prettying graphiql operations, which can lead to the cursor jumping around in the graphiql editor. <br/>
  [@hwillson](https://github.com/hwillson) in [#541](https://github.com/apollographql/apollo-client-devtools/pull/541)
- Make sure fragment imports are properly resolved. <br/>
  [@hwillson](https://github.com/hwillson) in [#542](https://github.com/apollographql/apollo-client-devtools/pull/542)

## 3.0.4 (2021-04-04)

- Fix an issue where removing a field in graphiql caused a panel crash. <br/>
  [@hwillson](https://github.com/hwillson) in [#508](https://github.com/apollographql/apollo-client-devtools/pull/508)

## 3.0.3 (2021-04-03)

- Make sure null and boolean values are rendered properly in the Cache tree. <br/>
  [@alexTayanovsky](https://github.com/alexTayanovsky) in [#446](https://github.com/apollographql/apollo-client-devtools/pull/446)
- Delay the loading / initialization of Apollo Client on each browser tab until it is really needed. <br/>
  [@hwillson](https://github.com/hwillson) in [#479](https://github.com/apollographql/apollo-client-devtools/pull/479)
- Make sure variables are copied to the GraphiQL panel when using the "Run in GraphiQL" button. <br/>
  [@hwillson](https://github.com/hwillson) in [#491](https://github.com/apollographql/apollo-client-devtools/pull/491)
- Make sure queries missing document details aren't attempted to be used. <br/>
  [@yrambler2001](https://github.com/yrambler2001) in [#500](https://github.com/apollographql/apollo-client-devtools/pull/500)

## 3.0.2 (2021-03-17)

- Update the `@apollo/client` dep to make sure >= 0.7.0 of `ts-invariant` is
  used, to pull in a fix that makes sure `window.process` remains writable. <br/>
  [@hwillson](https://github.com/hwillson) in [#463](https://github.com/apollographql/apollo-client-devtools/pull/463)

## 3.0.1 (2021-03-15)

- Update the `@apollo/client` dep to make sure >= 0.6.2 of `ts-invariant` is
  used, to pull in a fix that makes sure `window.process` remains writable. <br/>
  [@hwillson](https://github.com/hwillson) in [#460](https://github.com/apollographql/apollo-client-devtools/pull/460)

## 3.0.0 (2021-03-02)

- Apollo Client Devtools 3.0 is a ground up behind the scenes re-write that is focused on modernizing the codebase, making it easier to maintain and add new features to moving forward. It includes a new UI that aligns more closely with other Apollo tools like [Apollo Studio](https://www.apollographql.com/studio/develop/), and numerous integration/performance enhancements to better communicate with Apollo Client. The specific changes in this release are too numerous to list here, and are mostly internal, but for those interested in the details the majority of the changes can be seen in [#292](https://github.com/apollographql/apollo-client-devtools/pull/292).

## 2.3.5 (2020-12-18)

- Guard against uninitialized client race condition <br /> [@jeffhertzler]() in [#329](https://github.com/apollographql/apollo-client-devtools/pull/329)

## 2.3.4 (2020-12-14)

- Add interval to check for updates; resolves non-updating cache issue <br/> [@jcreighton]() in [#321](https://github.com/apollographql/apollo-client-devtools/pull/321)

## 2.3.3 (2020-10-30)

- Fix for undefined schemas error <br/> [@jcreighton]() in [#307](https://github.com/apollographql/apollo-client-devtools/pull/307)

## 2.3.2 (2020-10-29)

- Fix for local schema discovery <br/> [@micmro]() in [#286](https://github.com/apollographql/apollo-client-devtools/pull/286)

- Compatability with Apollo Client 3.3+ <br/> [@jcreighton]() in [#302](https://github.com/apollographql/apollo-client-devtools/pull/302)

- Fix queries not updating <br/> [@jcreighton]() in [#302](https://github.com/apollographql/apollo-client-devtools/pull/302)

## 2.3.1 (2020-06-02)

- Check for value before extracting \_\_typename <br/> [@jcreighton](https://github.com/jcreighton) in [#267](https://github.com/apollographql/apollo-client-devtools/pull/267)

- Fix to disable saving InspectionQuery results in the cache <br/> [@jcreighton](https://github.com/jcreighton) in [#273](https://github.com/apollographql/apollo-client-devtools/pull/273)

## 2.3.0 (2020-05-28)

- Support for Apollo Client 3 🎉 + fixes local state detection <br/>
  [@hwillson](https://github.com/hwillson) in [#263](https://github.com/apollographql/apollo-client-devtools/pull/263)

## 2.2.5 (2019-09-13)

- More fixes for sidebar scrolling. <br/>
  [@sagarhani](https://github.com/sagarhani) in [#225](https://github.com/apollographql/apollo-client-devtools/pull/225)

## 2.2.4

- Fix to enable scrolling on the explorer sidebar. <br/>
  [@RIP21](https://github.com/RIP21) in [#217](https://github.com/apollographql/apollo-client-devtools/pull/217)

## 2.2.3

- Integrate OneGraph's GraphiQL Explorer. <br/>
  [@sgrove](https://github.com/sgrove) in [#199](https://github.com/apollographql/apollo-client-devtools/pull/199)
- Make sure devtools can be used when the transport layer is websockets
  only. <br/>
  [@kamerontanseli](https://github.com/kamerontanseli) in [#163](https://github.com/apollographql/apollo-client-devtools/pull/163)
- Debounce broadcast messages to improve devtools responsiveness and
  memory usage. <br/>
  [@thomassuckow](https://github.com/thomassuckow) in [#173](https://github.com/apollographql/apollo-client-devtools/pull/173)
- Gracefully handle a failed version compatibility check. <br/>
  [@mjlyons](https://github.com/mjlyons) in [#201](https://github.com/apollographql/apollo-client-devtools/pull/201)
- Increase timeout when checking whether to display the devtools panel. <br/>
  [@Gongreg](https://github.com/Gongreg) in [#203](https://github.com/apollographql/apollo-client-devtools/pull/203)
- Fully reload devtools when a page reload happens, to make sure it is
  reconnected to the current Apollo Client instance properly. <br/>
  [@hwillson](https://github.com/hwillson) in [#205](https://github.com/apollographql/apollo-client-devtools/pull/205)

## 2.2.1 & 2.2.2

- Fixes an issue preventing scrolling from working properly in Chrome 72 and
  up. <br/>
  [@scfoxcode](https://github.com/scfoxcode) in [#193](https://github.com/apollographql/apollo-client-devtools/pull/193)

## 2.2.0

- Include local fields and types in GraphiQL ([#172](https://github.com/apollographql/apollo-client-devtools/issues/172), [#159](https://github.com/apollographql/apollo-client-devtools/issues/159))
  [@justinanastos](https://github.com/justinanastos) in [#188](https://github.com/apollographql/apollo-client-devtools/pull/188)

- Use Apollo Client v2.5 local state 🎉 ([#apollographql/apollo-client#4361](https://github.com/apollographql/apollo-client/pull/4361))
  [@cheapsteak](https://github.com/cheapsteak) and [@hwillson](https://github.com/hwillson) in [#166](https://github.com/apollographql/apollo-client-devtools/pull/166)

## 2.1.9

- Eliminate use of `window.localStorage`, removing the need for 3rd party cookies ([#118](https://github.com/apollographql/apollo-client-devtools/issues/118), [#142](https://github.com/apollographql/apollo-client-devtools/issues/142))
  [@justinanastos](https://github.com/justinanastos) in [#185](https://github.com/apollographql/apollo-client-devtools/pull/185)

## 2.1.8

- Fix mutations tab crashing devtools ([#182](https://github.com/apollographql/apollo-client-devtools/issues/182))
  [@justinanastos](https://github.com/justinanastos) in [#184](https://github.com/apollographql/apollo-client-devtools/pull/184)

## 2.1.7

- Removed https://devtools.apollodata.com/graphql from the content security
  policy section of `manifest.json`, since it doesn't need to be referenced
  based on how that endpoint is being used. Removing it helps with
  Firefox's security review process. <br/>
  [@hwillson](https://github.com/hwillson) in [#156](https://github.com/apollographql/apollo-client-devtools/pull/156)
- Fix to address issues caused by internal initial state not being set
  properly, due to trying to access the Apollo Client `queryManager` when
  it hasn't finished initializing. <br/>
  [@adampetrie](https://github.com/adampetrie) in [#139](https://github.com/apollographql/apollo-client-devtools/pull/139)
- Fix outdated client message
  <br>
  [@jonas-arkulpa](https://github.com/jonas-arkulpa)
  in [#157](https://github.com/apollographql/apollo-client-devtools/pull/157)
- Prepare to publish to npm (add README for npm and add version to package.json) ([#160](https://github.com/apollographql/apollo-client-devtools/issues/160))
  <br>
  [@cheapsteak](https://github.com/cheapsteak)
  in [#167](https://github.com/apollographql/apollo-client-devtools/pull/167)
- Adding code necessary for React Native support ([#160](https://github.com/apollographql/apollo-client-devtools/issues/160))
  <br>
  [@Gongreg](https://github.com/Gongreg)
  in [#165](https://github.com/apollographql/apollo-client-devtools/pull/165)
- Publish built extension (dist/) ([#169](https://github.com/apollographql/apollo-client-devtools/issues/169))
  <br>
  [@cheapsteak](https://github.com/cheapsteak)
  in [#170](https://github.com/apollographql/apollo-client-devtools/pull/170)
- Make prettier more developer-friendly
  <br>
  [@justinanastos](https://github.com/justinanastos)
  in [#178](https://github.com/apollographql/apollo-client-devtools/pull/178)
- Add sourcemaps to build
  <br>
  [@justinanastos](https://github.com/justinanastos)
  in [#179](https://github.com/apollographql/apollo-client-devtools/pull/179)
- Fix empty cache crashing cache inspector ([#107](https://github.com/apollographql/apollo-client-devtools/issues/107))
  <br>
  [@justinanastos](https://github.com/justinanastos)
  in [#177](https://github.com/apollographql/apollo-client-devtools/pull/177)
- Fix GraphiQL Documentation Explorer crashing with client schema extensions ([#107](https://github.com/apollographql/apollo-client-devtools/issues/107))
  <br>
  [@justinanastos](https://github.com/justinanastos)
  in [#180](https://github.com/apollographql/apollo-client-devtools/pull/180)

## 2.1.5

- Fixes a query name parsing issue that lead to a blank page showing when
  viewing the queries panel. <br/>
  [@hwillson](https://github.com/hwillson) in [#149](https://github.com/apollographql/apollo-client-devtools/pull/149)

## 2.1.4

- Removed all Google Analytics tracking. <br/>
  [@hwillson](https://github.com/hwillson) in [#143](https://github.com/apollographql/apollo-client-devtools/pull/143)
- Change cursor in dark theme to white <br/>
  [@islam3zzat](https://github.com/islam3zzat) in [#131](https://github.com/apollographql/apollo-client-devtools/pull/131)
- Fix issue where "Run in GraphiQL" does not include fragments <br/>
  [@henryqdineen](https://github.com/henryqdineen) in [#133](https://github.com/apollographql/apollo-client-devtools/pull/133)

## 2.1.3

- fixed styling of mutation list
- Allow to use `query.metadata.component.displayName` ([#126](https://github.com/apollographql/apollo-client-devtools/pull/126))
- Fixed mutation run in GraphiQL button ([#127](https://github.com/apollographql/apollo-client-devtools/pull/127))
- Fixed bug where query.queryString did not exist ([#125](https://github.com/apollographql/apollo-client-devtools/pull/125))
- Update vendor GraphiQL styles & fix autocomplete styling ([#123](https://github.com/apollographql/apollo-client-devtools/pull/123))

## 2.1.0

- rebuilt with new architecture
- initial local schema support (when using cache)
- initial subscription support
- improved dark theme

# < 2.1.0

- We didn't keep a changelog :-(
