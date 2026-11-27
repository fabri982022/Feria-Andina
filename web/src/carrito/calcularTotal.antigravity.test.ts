import { describe, expect, it } from "vitest";
import { calcularTotal } from "./calcularTotal.antigravity";

// Versión generada con Antigravity.
describe("calcularTotal (versión Antigravity)", () => {
  it("devuelve 0 cuando el carrito está vacío", () => {
    expect(calcularTotal([])).toBe(0);
  });

  it("calcula el total de un producto con descuento y redondea a 2 decimales", () => {
    expect(
      calcularTotal([{ precio: 19.99, cantidad: 2, descuento: 0.1 }]),
    ).toBe(35.98);
  });

  it("lanza 'Cantidad inválida' si alguna cantidad es negativa", () => {
    expect(() =>
      calcularTotal([
        { precio: 100, cantidad: 1 },
        { precio: 50, cantidad: -2 },
      ]),
    ).toThrow("Cantidad inválida");
  });

  it("suma múltiples productos con y sin descuento redondeando correctamente", () => {
    expect(
      calcularTotal([
        { precio: 10.5, cantidad: 2 },
        { precio: 1.005, cantidad: 1 },
        { precio: 25, cantidad: 1, descuento: 0.2 },
      ]),
    ).toBe(42.01);
  });

  it("maneja cantidad 0 y descuentos límite (0 y 1)", () => {
    expect(
      calcularTotal([
        { precio: 50, cantidad: 0, descuento: 0.5 },
        { precio: 30, cantidad: 2, descuento: 1 },
        { precio: 15.25, cantidad: 1, descuento: 0 },
      ]),
    ).toBe(15.25);
  });

  it("valida precios negativos y descuentos fuera de rango [0, 1]", () => {
    expect(() =>
      calcularTotal([{ precio: -10, cantidad: 1 }]),
    ).toThrow("Precio inválido");

    expect(() =>
      calcularTotal([{ precio: 10, cantidad: 1, descuento: 1.5 }]),
    ).toThrow("Descuento inválido");
  });
});
