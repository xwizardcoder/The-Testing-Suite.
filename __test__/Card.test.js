import { render, screen } from "@testing-library/react";
import Card from "../components/Card";

test("Card shows correct title", () => {
  render(<Card title="Hello Card" />);
  expect(screen.getByText("Hello Card")).toBeInTheDocument();
});