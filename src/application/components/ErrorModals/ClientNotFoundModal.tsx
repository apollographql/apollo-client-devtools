import { Button } from "../Button";
import { Disclosure } from "../Disclosure";
import { ExternalLink } from "../ExternalLink";
import { GitHubIssueLink } from "../GitHubIssueLink";
import { Modal } from "../Modal";

interface ClientNotFoundModalProps {
  open: boolean;
  onRetry: () => void;
}

function DevtoolsEnabledOptionLink() {
  return (
    <ExternalLink href="https://www.apollographql.com/docs/react/api/core/ApolloClient#devtoolsoptions-enabled">
      <code>devtools.enabled</code> option
    </ExternalLink>
  );
}

export function ClientNotFoundModal({
  open,
  onRetry,
}: ClientNotFoundModalProps) {
  return (
    <Modal open={open} size="xl">
      <Modal.Header>
        <Modal.Title>Could not find client</Modal.Title>
        <Modal.Description>
          An Apollo Client instance was not found, either because an Apollo
          Client instance was never created, or because it could not be
          discovered. Apollo Client Devtools connects automatically as soon as a
          client is created. You can often solve this issue by setting the{" "}
          <DevtoolsEnabledOptionLink /> in your <code>ApolloClient</code>{" "}
          instance to <code>true</code> (or the <code>connectToDevTools</code>{" "}
          option in Apollo Client versions before 3.11).
        </Modal.Description>
        <Modal.Description>
          If you&apos;ve already set the <DevtoolsEnabledOptionLink />, please
          try one of the following suggestions.
        </Modal.Description>
        <Modal.Description>
          Please <GitHubIssueLink>create an issue</GitHubIssueLink> if you have
          followed the suggestions and continue to see this message. This could
          be a bug with Apollo Client Devtools.
        </Modal.Description>
      </Modal.Header>
      <Modal.Body>
        <div className="mt-4 flex flex-col gap-2">
          <Disclosure>
            <Disclosure.Button>
              I&apos;m running my application in development mode
            </Disclosure.Button>
            <Disclosure.Panel>
              <p>
                By default, Apollo Client connects to Apollo Client Devtools in
                development mode. It detects the current environment using the{" "}
                <code>globalThis.__DEV__</code> variable.{" "}
              </p>
              <p className="mt-4">
                You may need to tweak your bundler settings to set{" "}
                <code>globalThis.__DEV__</code> correctly. See the{" "}
                <ExternalLink href="https://www.apollographql.com/docs/react/development-testing/reducing-bundle-size/">
                  &quot;Reducing bundle size&quot;
                </ExternalLink>{" "}
                article for examples on configuring your bundler.
              </p>
              <p className="mt-4">
                Alternatively, set the <DevtoolsEnabledOptionLink /> to{" "}
                <code>true</code> in your Apollo Client instance.
              </p>
            </Disclosure.Panel>
          </Disclosure>

          <Disclosure>
            <Disclosure.Button>
              I&apos;m running my application in production mode
            </Disclosure.Button>
            <Disclosure.Panel>
              By default, Apollo Client only connects to Apollo Client Devtools
              in development mode. To use Apollo Client Devtools for your
              production application, set the <DevtoolsEnabledOptionLink /> to{" "}
              <code>true</code> in your Apollo Client instance.
            </Disclosure.Panel>
          </Disclosure>

          <Disclosure>
            <Disclosure.Button>
              My Apollo Client instance is created in an iframe
            </Disclosure.Button>
            <Disclosure.Panel>
              Apollo Client Devtools does not currently support clients created
              in iframes. Please follow{" "}
              <ExternalLink href="https://github.com/apollographql/apollo-client-devtools/discussions/380">
                this discussion
              </ExternalLink>{" "}
              for updates on this feature.
            </Disclosure.Panel>
          </Disclosure>

          <Disclosure>
            <Disclosure.Button>
              I have set <code>devtools.enabled</code> to <code>true</code>
            </Disclosure.Button>
            <Disclosure.Panel>
              <p>
                Apollo Client sets a global{" "}
                <code>window.__APOLLO_CLIENT__</code> variable when it connects
                to Apollo Client Devtools. Check your browser console for{" "}
                <code>window.__APOLLO_CLIENT__</code> to see if this variable is
                set.
              </p>
              <p className="mt-4">
                If the value is <code>undefined</code>, this is most likely a
                bug with Apollo Client. Please open a{" "}
                <GitHubIssueLink repository="apollo-client">
                  GitHub issue
                </GitHubIssueLink>{" "}
                in the Apollo Client repository to get help from the Apollo
                Client maintainers.
              </p>
            </Disclosure.Panel>
          </Disclosure>

          <Disclosure>
            <Disclosure.Button>
              I&apos;ve exhausted all other options
            </Disclosure.Button>
            <Disclosure.Panel>
              This could be a bug with Apollo Client Devtools. Please create a{" "}
              <GitHubIssueLink>GitHub issue</GitHubIssueLink> to get help from
              the Apollo Client maintainers.
            </Disclosure.Panel>
          </Disclosure>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button size="md" variant="primary" onClick={onRetry}>
          Retry
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
