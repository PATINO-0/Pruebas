import { render, screen } from "@testing-library/react";
import App from "./App";

test("renderiza la app con la barra de navegación", () => {
  render(<App />);
  expect(
    screen.getByText(/UCC : Prácticas Desarrollo Multimedia/i)
  ).toBeInTheDocument();
});
