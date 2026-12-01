import { act, screen } from "@testing-library/react";
import { renderWithApolloClient } from "../../../utilities/testing/renderWithApolloClient";
import { NoClientEmptyState } from "../NoClientEmptyState";

jest.mock("../../../../extension/devtools/panelRpcClient.ts");

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test("does not show the spinner or tips right away", () => {
  renderWithApolloClient(<NoClientEmptyState />);

  expect(
    screen.queryByText("Looking for an Apollo Client instance...")
  ).not.toBeInTheDocument();
  expect(
    screen.queryByText("No Apollo Client found yet")
  ).not.toBeInTheDocument();
});

test("shows the spinner after 500ms", () => {
  renderWithApolloClient(<NoClientEmptyState />);

  act(() => jest.advanceTimersByTime(500));

  expect(
    screen.getByText("Looking for an Apollo Client instance...")
  ).toBeInTheDocument();
  expect(
    screen.queryByText("No Apollo Client found yet")
  ).not.toBeInTheDocument();
});

test("shows the tips after 10 seconds", () => {
  renderWithApolloClient(<NoClientEmptyState />);

  act(() => jest.advanceTimersByTime(10_000));

  expect(screen.getByText("No Apollo Client found yet")).toBeInTheDocument();
  expect(
    screen.queryByText("Looking for an Apollo Client instance...")
  ).not.toBeInTheDocument();
});
