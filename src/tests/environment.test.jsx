import { test, expect } from "@jest/globals";
import { render, screen } from "@testing-library/react";

test("El entorno de pruebas funciona correctamente", () => {
  render(<h1>Entre Cartuchos</h1>);

  expect(screen.getByRole("heading")).toHaveTextContent(
    "Entre Cartuchos"
  );
});