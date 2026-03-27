import { render, screen, waitFor } from "@testing-library/react";
import User from "../components/User";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ name: "Saurabh" }),
  })
);

test("Fetches and displays user", async () => {
  render(<User />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText("Saurabh")).toBeInTheDocument();
  });
});