export const PRODUCTS = [
  {
    id: 1, name: "Smart TV Samsung 50\" LED 4K Crystal UHD U8000F",
    oldPrice: "679.999", price: "629.999", off: 7, cuotas: 9,
    img: "prod-tv-samsung-50.jpg", category: "Televisores",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: 15,
    priceNac: "520.660,33", envio: "GRATIS", llegaEn: "mañana",
    marca: "Samsung", descripcion: "Smart TV Samsung 50\" Crystal UHD 4K con tecnología Crystal Processor 4K, HDR, Motion Rate 120, PurColor y acceso a plataformas de streaming.",
    specs: [
      { key: "Resolución", val: "4K Ultra HD (3840 x 2160)" },
      { key: "Tamaño", val: "50 pulgadas" },
      { key: "Panel", val: "LED Crystal UHD" },
      { key: "Smart TV", val: "Tizen OS" },
      { key: "Conectividad", val: "Wi-Fi, Bluetooth, 3x HDMI, 2x USB" },
      { key: "HDR", val: "HDR10+" },
    ]
  },
  {
    id: 2, name: "Heladera Philco No Frost Side by Side PHSB470XD2",
    oldPrice: "1.739.999", price: "1.199.999", off: 31, cuotas: 6,
    img: "prod-heladera-philco.jpg", category: "Heladeras Freezers",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: 15,
    modo: 20, priceNac: "991.734,71", envio: "GRATIS", llegaEn: "mañana",
    marca: "Philco", descripcion: "Heladera Side by Side No Frost con dispensador de agua y hielo, panel digital touch, sistema de filtrado y capacidad total de 470 litros.",
    specs: [
      { key: "Capacidad", val: "470 litros" },
      { key: "Sistema", val: "No Frost" },
      { key: "Dispensador", val: "Agua y hielo" },
      { key: "Freezer", val: "Side by Side" },
      { key: "Color", val: "Inox" },
    ]
  },
  {
    id: 3, name: "Prepaid Card Samsung S26",
    price: "300.000", cuotas: 3,
    img: "prod-samsung-s26.jpg", category: "Celulares",
    badge: "Beneficio S26", samsung: true,
    priceNac: "247.933,88", modo: 20, envio: "GRATIS", llegaEn: "48hs",
    marca: "Samsung", descripcion: "Prepaid Card para la compra de tu Samsung Galaxy S26 Series. Comprá $300.000 y obtené $300.000 extra para usar en la compra de tu Samsung Galaxy S26 Series.",
    specs: [
      { key: "Uso", val: "Para compra de Samsung Galaxy S26 Series" },
      { key: "Valor", val: "$300.000" },
      { key: "Beneficio", val: "$300.000 extra" },
      { key: "Validez", val: "Hasta agotar stock" },
    ]
  },
  {
    id: 4, name: "Lavarropas Carga Frontal 6,5Kg 800 RPM Philco",
    oldPrice: "849.999", price: "579.999", off: 31, cuotas: 12,
    img: "prod-lavarropas-philco.jpg", category: "Lavado",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: 15,
    priceNac: "479.338,02", envio: "GRATIS", llegaEn: "mañana",
    marca: "Philco", descripcion: "Lavarropas carga frontal Philco de 6,5 kg con 800 RPM de centrifugado, 12 programas de lavado y clase energética A+++.",
    specs: [
      { key: "Capacidad", val: "6,5 kg" },
      { key: "Centrifugado", val: "800 RPM" },
      { key: "Programas", val: "12" },
      { key: "Clase energética", val: "A+++" },
      { key: "Carga", val: "Frontal" },
    ]
  },
  {
    id: 5, name: "Playstation 5 Digital Bundle 2 Astro+GT7",
    oldPrice: "1.399.999", price: "1.199.999", off: 14, cuotas: 12,
    img: "prod-ps5.jpg", category: "Consolas",
    badge: "OFERTA DEL DIA", coupon: "FRAVE15", couponOff: 15,
    priceNac: "991.734,71", envio: "GRATIS", llegaEn: "mañana",
    marca: "Sony", descripcion: "PlayStation 5 Digital Edition incluye Astro's Playroom y Gran Turismo 7. Experimenta el futuro del gaming con el DualSense y carga ultrarrápida SSD.",
    specs: [
      { key: "Almacenamiento", val: "825 GB SSD" },
      { key: "Resolución", val: "Hasta 8K" },
      { key: "Frame rate", val: "Hasta 120fps" },
      { key: "Ray Tracing", val: "Si" },
      { key: "Juegos incluidos", val: "Astro's Playroom + Gran Turismo 7" },
    ]
  },
  {
    id: 6, name: "Notebook Lenovo IdeaPad Slim 5i i7 16\" FULL HD",
    oldPrice: "2.028.361", price: "1.419.852", off: 30,
    img: "prod-notebook-lenovo.jpg", category: "Notebooks",
    priceNac: "1.284.934,57", llegaEn: "48hs",
    marca: "Lenovo", descripcion: "Notebook Lenovo IdeaPad Slim 5i con procesador Intel Core i7, pantalla 16\" Full HD, diseño ultradelgado y batería de larga duración.",
    specs: [
      { key: "Procesador", val: "Intel Core i7" },
      { key: "Pantalla", val: "16\" FULL HD IPS" },
      { key: "RAM", val: "16 GB DDR5" },
      { key: "Almacenamiento", val: "512 GB SSD NVMe" },
      { key: "Sistema Operativo", val: "Windows 11 Home" },
    ]
  },
  {
    id: 7, name: "Celular Motorola Edge 60 Fusion 8 GB 256 GB",
    oldPrice: "799.999", price: "699.999", off: 12, cuotas: 12,
    img: "prod-moto-edge60.jpg", category: "Celulares",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: 15,
    priceNac: "578.511,57", envio: "GRATIS", llegaEn: "mañana",
    marca: "Motorola", descripcion: "Motorola Edge 60 Fusion con pantalla pOLED 6,7\", procesador Snapdragon 7s Gen 3, cámara de 50MP con OIS y carga rápida de 68W.",
    specs: [
      { key: "Pantalla", val: "6,7\" pOLED 144Hz" },
      { key: "Procesador", val: "Snapdragon 7s Gen 3" },
      { key: "RAM", val: "8 GB" },
      { key: "Almacenamiento", val: "256 GB" },
      { key: "Cámara principal", val: "50 MP OIS" },
      { key: "Batería", val: "5000 mAh, 68W" },
    ]
  },
  {
    id: 8, name: "Aire Acondicionado Inverter Admiral AD09AGINV 2300F",
    price: "699.999", cuotas: 3,
    img: "prod-aire-admiral.jpg", category: "Climatizacion",
    modo: 20, priceNac: "578.511,57", envio: "GRATIS", llegaEn: "mañana",
    marca: "Admiral", descripcion: "Aire acondicionado split inverter frio/calor Admiral 2300 frigorías, clase A++, control Wi-Fi, filtro anti-bacterias y función sleep.",
    specs: [
      { key: "Frigorías", val: "2300" },
      { key: "Tecnología", val: "Inverter" },
      { key: "Clase energética", val: "A++" },
      { key: "Conexión", val: "Wi-Fi" },
      { key: "Función", val: "Frío/Calor" },
    ]
  },
  {
    id: 9, name: "Smart TV TCL 32\" QLED FHD 32S5K Google TV",
    oldPrice: "322.399", price: "309.999", off: 4, cuotas: 9,
    img: "prod-tv-tcl-32.jpg", category: "Televisores",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: 15,
    priceNac: "256.197,52", envio: "GRATIS", llegaEn: "mañana",
    marca: "TCL", descripcion: "Smart TV TCL 32\" QLED Full HD con Google TV, Hands-Free Voice Control, Dolby Audio y acceso a todas las plataformas de streaming.",
    specs: [
      { key: "Resolución", val: "Full HD (1920 x 1080)" },
      { key: "Tamaño", val: "32 pulgadas" },
      { key: "Panel", val: "QLED" },
      { key: "Smart TV", val: "Google TV" },
      { key: "Audio", val: "Dolby Audio" },
    ]
  },
  {
    id: 10, name: "Freidora Admiral AD-AF5007M 6L",
    oldPrice: "99.999", price: "64.999", off: 35, cuotas: 3,
    img: "prod-freidora-admiral.jpg", category: "Pequeños Electro",
    badge: "ELECTRO FANS", modo: 20, priceNac: "53.718,18", llegaEn: "mañana",
    marca: "Admiral", descripcion: "Freidora sin aceite Admiral 6 litros con pantalla digital, 8 programas preestablecidos, temperatura regulable y capacidad para toda la familia.",
    specs: [
      { key: "Capacidad", val: "6 litros" },
      { key: "Potencia", val: "1700W" },
      { key: "Temperatura", val: "80°C - 200°C" },
      { key: "Programas", val: "8" },
      { key: "Display", val: "Digital táctil" },
    ]
  },
];

export const formatPrice = (priceStr) => {
  const num = parseFloat(String(priceStr).replace(/\./g, "").replace(",", "."));
  return isNaN(num) ? priceStr : num.toLocaleString("es-AR");
};
