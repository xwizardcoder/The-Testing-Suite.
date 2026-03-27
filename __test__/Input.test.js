import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "../components/Input";

test("Input updates on typing", async () => {
  render(<Input />);
  const input = screen.getByPlaceholderText("Enter name");

  await userEvent.type(input, "Saurabh");

  expect(input).toHaveValue("Saurabh");
});