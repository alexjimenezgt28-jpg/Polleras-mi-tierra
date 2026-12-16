import type { ArticuloCatalogo } from "@/lib/catalogo";

export const CATEGORIAS_VENTA = [
  "Camisa",
  "Falda",
  "Enagua",
  "Rebozo",
  "Vestido",
  "Pollera",
  "Conjunto",
  "Blusa",
] as const;

export const NOTA_VENTAS =
  "Solo prendas para vestir; no incluimos tembleques, joyero ni zapatos.";

export type PrendaVenta = ArticuloCatalogo & {
  descripcion: string;
  precio: number;
  imagenUrl: string | null;
  // Estado opcional para marcar piezas ya vendidas (prototipo/local).
  estado?: "DISPONIBLE" | "VENDIDA";
  vendida?: boolean;
};

export const prendasVenta: PrendaVenta[] = [
  {
    id: "vestido-rosado-m",
    nombre: "Vestido rosado",
    categoria: "Vestido",
    talla: "M",
    color: "Rosado",
    descripcion: "Vestido sombreado con tejido y detalles en fucsia.",
    estilo: "Sombreado",
    precio: 500,
    imagenUrl: "/ventas/vestido-rosado-m.jpg",
    estado: "DISPONIBLE",
    vendida: false,
  },
  {
    id: "conjunto-pantalon-amarillo-s",
    nombre: "Conjunto de pantal?n amarillo",
    categoria: "Conjunto",
    talla: "S",
    color: "Amarillo",
    descripcion: "Conjunto amarillo con sombreado de color rojo, verde esmeralda y verde oscuro.",
    estilo: "Sombreado",
    precio: 150,
    imagenUrl: "/ventas/conjunto-pantalon-amarillo-s.jpg",
    estado: "DISPONIBLE",
    vendida: false,
  },
  {
    id: "vestido-marcado-naranja-s",
    nombre: "Vestido marcado naranja",
    categoria: "Vestido",
    talla: "S",
    color: "Naranja",
    descripcion: "Vestido blanco con marcados color naranja.",
    estilo: "Marcado",
    precio: 200,
    imagenUrl: "/ventas/vestido-marcado-naranja-s.jpg",
    estado: "DISPONIBLE",
    vendida: false,
  },
  {
    id: "vestido-peach-m",
    nombre: "Vestido melocot?n",
    categoria: "Vestido",
    talla: "M",
    color: "Melocot?n",
    descripcion: "Vestido melocot?n con mundillos de color morado, fucsia y naranja.",
    estilo: "Mundillo",
    precio: 175,
    imagenUrl: "/ventas/vestido-peach-m.jpg",
    estado: "DISPONIBLE",
    vendida: false,
  },
  {
    id: "conjunto-marcado-rojo-l",
    nombre: "Conjunto marcado rojo",
    categoria: "Conjunto",
    talla: "L",
    color: "Rojo vino",
    descripcion: "Conjunto de falda marcado de color rojo vino, rojo y fucsia.",
    estilo: "Marcado",
    precio: 1000,
    imagenUrl: "/ventas/conjunto-marcado-rojo-l.jpg",
    estado: "VENDIDA",
    vendida: true,
  },
  {
    id: "vestido-azul-sombreado-xl",
    nombre: "Vestido azul sombreado",
    categoria: "Vestido",
    talla: "XL",
    color: "Azul",
    descripcion: "Vestido azul con sombreado de color celeste, rojo, amarillo y rosado.",
    estilo: "Sombreado",
    precio: 300,
    imagenUrl: "/ventas/vestido-azul-sombreado-xl.jpg",
    estado: "VENDIDA",
    vendida: true,
  },
  {
    id: "vestido-verde-limon-celeste-l",
    nombre: "Vestido verde lim?n con celeste",
    categoria: "Vestido",
    talla: "L",
    color: "Celeste",
    descripcion: "Vestido de color verde lima con tejido en gancho de color celeste.",
    estilo: "Tejido en gancho",
    precio: 400,
    imagenUrl: "/ventas/vestido-verde-limon-celeste-l.jpg",
    estado: "DISPONIBLE",
    vendida: false,
  },
  {
    id: "conjunto-pantalon-celeste-l",
    nombre: "Conjunto de pantal?n celeste pastel",
    categoria: "Conjunto",
    talla: "L",
    color: "Celeste",
    descripcion: "Conjunto de pantal?n con marcado en blanco y tejido en gancho blanco.",
    estilo: "Marcado",
    precio: 400,
    imagenUrl: "/ventas/conjunto-pantalon-celeste-l.jpg",
    estado: "DISPONIBLE",
    vendida: false,
  },
  {
    id: "blusa-marcada-fiuccia-m",
    nombre: "Blusa marcada fucsia",
    categoria: "Blusa",
    talla: "M",
    color: "Fucsia",
    descripcion: "Blusa a los hombros marcada en tonos fucsia, rosado, naranja y rojo vino.",
    estilo: "Marcado",
    precio: 550,
    imagenUrl: "/ventas/blusa-marcada-fiuccia-m.jpg",
    estado: "VENDIDA",
    vendida: true,
  }
];
