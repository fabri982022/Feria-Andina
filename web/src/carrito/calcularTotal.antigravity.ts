// Versión generada con Antigravity.

/** Representa un producto dentro del carrito de compras. */
export interface ProductoCarrito {
  readonly precio: number;
  readonly cantidad: number;
  readonly descuento?: number;
}

/**
 * Redondea un importe monetario a dos decimales evitando errores comunes de punto flotante.
 */
function redondearMoneda(monto: number): number {
  if (monto === 0) {
    return 0;
  }

  return Math.round(Number((monto * 100).toPrecision(15))) / 100;
}

/**
 * Valida un producto del carrito y calcula su subtotal aplicando el descuento si corresponde.
 */
function calcularSubtotalProducto(producto: ProductoCarrito): number {
  const { precio, cantidad, descuento = 0 } = producto;

  if (!Number.isFinite(cantidad) || cantidad < 0) {
    throw new Error("Cantidad inválida");
  }

  if (!Number.isFinite(precio) || precio < 0) {
    throw new Error("Precio inválido");
  }

  if (!Number.isFinite(descuento) || descuento < 0 || descuento > 1) {
    throw new Error("Descuento inválido");
  }

  return precio * cantidad * (1 - descuento);
}

/**
 * Calcula el total de un carrito de productos redondeado a dos decimales.
 * Lanza un Error con "Cantidad inválida" si algún producto tiene cantidad negativa.
 */
export function calcularTotal(items: readonly ProductoCarrito[]): number {
  let total = 0;

  for (const item of items) {
    total += calcularSubtotalProducto(item);
  }

  return redondearMoneda(total);
}
