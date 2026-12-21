/**
 * HOJA DE RUTA INMOBILIARIA - IVANA MOLINA & ASOCIADOS BIENES RAÍCES
 * Lógica Vanilla JS (ES6+) con Generación de PDF Reparada e Imágenes Robustas
 */

// ============================================================
// CONFIGURACIÓN: número WhatsApp para compartir (sin +, con código país)
// ============================================================
const WHATSAPP_NUMBER = '541168091223';

// WhatsApp icon SVG string (reutilizable)
const WPP_ICON_SVG = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style="flex-shrink:0;"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;

const DEFAULT_PROPIEDADES = [
  {
    "id": 57,
    "nombre": "Casa Quinta en Venta – Cevallos 1374",
    "tipo": "Casa Quinta",
    "precio": 75000,
    "ubicacion": "20 de Junio",
    "direccion": "Cevallos 1374, 20 de Junio, La Matanza",
    "superficie": "395 m² (80 m² cub.)",
    "estado": "Muy Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_36_PORTADA.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_01_1.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_02_2.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_03_3.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_04_4.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_05_5.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_06_6.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_07_7.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_08_8.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_09_9.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_10_10.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_11_11.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_12_12.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_13_13.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_14_14.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_15_15.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_16_16.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_17_17.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_18_18.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_19_19.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_20_20.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_21_21.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_22_22.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_23_23.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_24_24.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_25_25.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_26_26.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_27_27.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_28_28.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_29_29.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_30_30.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_31_31.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_32_32.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_33_33.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_34_34.jpg",
      "assets/imagenes/20-de-junio/venta/Cevallos../wm_limpia_35_35.jpg"
    ],
    "video": "",
    "potencial_inversion": "CASA QUINTA EN VENTA – 20 DE JUNIO (395 m²)\nUbicación: Cevallos 1374, 20 de Junio, La Matanza.\nValor de venta: USD 75.000.\n\nCasa quinta en venta desarrollada sobre un lote de 395 m² con 80 m² cubiertos, ubicada a escasos metros del asfalto en un entorno tranquilo y de fácil acceso.\n\nEn su interior ofrece un ambiente integrado en L de cocina, comedor y living con techos de madera de pino, tres dormitorios y un baño completo. Al frente presenta una galería semicubierta y en el sector posterior cuenta con piscina de fibra de vidrio de 6 x 3 metros aproximadamente.\n\nDispone además de un quincho cerrado de 10 x 3,20 metros con función de cochera cubierta, equipado con baño auxiliar y mesada con bacha. Equipada con bomba sumergible, resulta apta tanto para vivienda permanente como para uso recreativo de fin de semana.\n\nCaracterísticas principales:\n• Superficie total: 395 m² (terreno regular) | Superficie cubierta: 80 m²\n• 4 ambientes: living, comedor, cocina integrada, 3 dormitorios y 2 baños (principal + auxiliar en quincho)\n• Quincho cerrado / cochera cubierta (10 x 3,20 m) con mesada y bacha\n• Piscina de fibra de vidrio (6 x 3 m aprox.), parrilla, patio y galería semicubierta\n• Antigüedad: 5 años | Acceso por ripio\n• Servicios y confort: energía eléctrica, acceso a Internet, aire acondicionado y bomba sumergible\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\nMatrícula profesional: 1048 CDMDLM.",
    "renta_estimada": "",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Cevallos 1374, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-quinta-cevallos-1374-20-de-junio-venta"
  },
  {
    "id": 56,
    "nombre": "Terreno en Venta – De Valparaíso (Pontevedra)",
    "tipo": "Lote",
    "precio": 20000,
    "ubicacion": "Pontevedra",
    "direccion": "De Valparaíso (entre Av. Otero y Muñiz), Pontevedra, Merlo",
    "superficie": "330 m² (11,03 x 31 m)",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_01_1.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_02_2.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_03_3.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_04_4.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_05_5.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_06_6.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_07_7.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_08_8.jpg",
      "assets/imagenes/pontevedra/venta/Delvalparaiso.../wm_limpia_09_9.jpg"
    ],
    "video": "",
    "potencial_inversion": "TERRENO EN VENTA – PONTEVEDRA\nUbicación: Calle De Valparaíso, entre Avenida Otero y Muñiz, Pontevedra, Partido de Merlo.\nValor de venta: USD 20.000.\n\nSe ofrece a la venta excelente lote de terreno ubicado sobre la calle De Valparaíso, entre Avenida Otero y Muñiz, en la ciudad de Pontevedra, partido de Merlo. La propiedad cuenta con una ubicación estratégica de fácil acceso y conectividad dentro de la zona.\n\nEl lote dispone de medidas regulares de 11,03 metros de frente por 31 metros de fondo, conformando una superficie total de 330 metros cuadrados. Además, cuenta con una perforación de agua de 60 metros. Por sus dimensiones y entorno, representa una alternativa ideal tanto para el desarrollo de vivienda permanente como para proyecto de inversión.\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\nMatrícula profesional: 1048 CDMDLM.",
    "renta_estimada": "",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "De Valparaiso y Avenida Otero, Pontevedra, Merlo, Provincia de Buenos Aires, Argentina",
    "slug": "terreno-de-valparaiso-pontevedra-venta"
  },
  {
    "id": 55,
    "nombre": "Casa en Alquiler – De la Amistad (Pontevedra)",
    "tipo": "Casa Quinta",
    "precio": 1000000,
    "ubicacion": "Pontevedra",
    "direccion": "De la Amistad (entre Del Perú y De la Virgen), Pontevedra, Merlo",
    "superficie": "3 Dormitorios + Patio + Cochera Techada + Cuarto al Fondo",
    "estado": "Muy Bueno",
    "habitaciones": 3,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_01_1.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_02_2.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_03_3.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_04_4.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_05_5.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_06_6.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_07_7.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_08_8.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_09_9.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_10_10.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_11_11.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_12_12.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_13_13.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_14_14.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_15_15.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_16_16.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_17_17.jpg",
      "assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_18_18.jpg"
    ],
    "video": "",
    "potencial_inversion": "CASA EN ALQUILER – DE LA AMISTAD, PONTEVEDRA\nUbicación: Calle De la Amistad, entre Del Perú y De la Virgen, Pontevedra, Partido de Merlo.\nValor del alquiler mensual: $ 1.000.000.\n\nPropiedad en alquiler ubicada sobre la calle De la Amistad, entre Del Perú y De la Virgen, en la localidad de Pontevedra. La vivienda cuenta con un amplio living comedor integrado a la cocina, generando un espacio principal cómodo y funcional.\n\nDispone de tres dormitorios (uno de ellos pensado originalmente como estudio, pero con dimensiones y características totalmente adaptables como tercera habitación), un baño completo, sector de lavadero independiente y espacio techado para guardar un vehículo.\n\nAdemás, dispone de un patio trasero y un cuarto de guardado (tipo departamento monoambiente) en el fondo.\n\nREQUISITOS Y CONDICIONES:\n• Plazo: 24 meses (2 años).\n• Actualización: Indexación cuatrimestral regida por IPC con un piso mínimo del 10 %.\n• Montos iniciales para el ingreso:\n  - Mes de alquiler por adelantado: $ 1.000.000\n  - Mes de depósito en garantía: $ 1.000.000\n  - Mes de honorarios inmobiliarios: $ 1.000.000\n  - Más gastos administrativos de pedidos de informes.\n• Garantía (presentar una de las tres opciones):\n  - 3 recibos de sueldo que dupliquen como mínimo el valor del alquiler ($ 2.000.000 o más cada uno).\n  - Seguro de caución.\n  - Garantía propietaria.\n• Requisitos adicionales:\n  - Seguro contra incendios vigente sobre la propiedad al momento de la firma.\n  - Uno de los impuestos de la propiedad queda a cargo del locatario (junto con los servicios que consuma).\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\nMatrícula profesional: 1048 CDMDLM.",
    "renta_estimada": "$ 1.000.000 / mes",
    "destinos": [
      "Vivienda",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "De la Amistad y Del Peru, Pontevedra, Merlo, Provincia de Buenos Aires, Argentina",
    "slug": "casa-de-la-amistad-pontevedra-alquiler"
  },
  {
    "id": 54,
    "nombre": "Casa en Esquina en Venta – De los Españoles y Tacuarí",
    "tipo": "Casa Quinta",
    "precio": 110000,
    "ubicacion": "Pontevedra",
    "direccion": "De los Españoles y Tacuarí, Pontevedra Centro, Merlo",
    "superficie": "245 m² (145 m² cub.)",
    "estado": "Excelente",
    "habitaciones": 2,
    "banos": 3,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_01_1_1_PORTADA.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_02_1.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_03_2.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_04_3.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_05_4.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_06_6.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_07_7.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_08_8.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_09_9.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_10_10.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_11_11.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_12_12.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_13_13.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_14_14.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_15_15.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_16_16.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_17_17.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_18_18.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_19_19.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_20_20.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_21_21.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_22_22.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_23_23.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_24_24.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_25_25.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_26_26.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_27_27.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_28_28.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_29_29.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_30_30.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_31_31.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_32_32.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_33_33.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_34_34.jpg",
      "assets/imagenes/pontevedra/venta/De Los Espanioles y  Tacuari/Espanioles y Tacuari_limpia_35_35.jpg"
    ],
    "video": "",
    "potencial_inversion": "Propiedad en esquina en venta – Pontevedra Centro, Merlo\nValor de venta: USD 110.000\n\nExcelente casa de construcción sólida ubicada en la esquina de De los Españoles y Tacuarí, en una zona céntrica y estratégica de Pontevedra, a pocos metros de colegios, comercios y paradas de colectivos.\n\nDesarrollada sobre un lote de 245 m² totales con 145 m² cubiertos, se destaca por su distribución funcional, su luminosidad y la amplitud de todos sus ambientes.\n\nCaracterísticas principales:\n• Living comedor de generosas dimensiones con excelente ingreso de luz natural.\n• Cocina muy amplia y cómoda.\n• 2 dormitorios luminosos.\n• 3 baños completos más antebaño, brindando mayor practicidad para el uso diario.\n• Patio semicubierto con parrilla y sector independiente de lavadero.\n• Cochera cubierta con capacidad para 2 vehículos.\n\nConsultanos para coordinar una visita y conocer esta propiedad.\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\nMatrícula profesional: 1048 CDMDLM.",
    "renta_estimada": "",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "De los Espanoles y Tacuari, Pontevedra, Merlo, Provincia de Buenos Aires, Argentina",
    "slug": "casa-esquina-de-los-espanoles-y-tacuari-pontevedra-venta"
  },
  {
    "id": 53,
    "nombre": "Local Comercial a Estrenar – De los Franceses 4391",
    "tipo": "Comercial",
    "precio": 550000,
    "ubicacion": "Pontevedra",
    "direccion": "De los Franceses 4391, Pontevedra, Partido de Merlo, Provincia de Buenos Aires",
    "superficie": "32 m² aprox. (4 x 8 m)",
    "estado": "A estrenar",
    "habitaciones": 1,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_01_numero6.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_01_WhatsApp_Image_2026-12-11_at_18_12_18.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_02_WhatsApp_Image_2026-12-11_at_18_12_19__1_.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_03_WhatsApp_Image_2026-12-11_at_18_12_19.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_04_WhatsApp_Image_2026-12-11_at_18_12_20__1_.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_05_WhatsApp_Image_2026-12-11_at_18_12_20.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_07_WhatsApp_Image_2026-12-11_at_18_12_22.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_08_WhatsApp_Image_2026-12-11_at_18_12_23.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_09_WhatsApp_Image_2026-12-11_at_18_12_24__1_.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_10_WhatsApp_Image_2026-12-11_at_18_12_24.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_11_WhatsApp_Image_2026-12-11_at_18_12_26__1_.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_12_WhatsApp_Image_2026-12-11_at_18_12_26.jpg",
      "assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_13_WhatsApp_Image_2026-12-11_at_18_12_27.jpg"
    ],
    "video": "",
    "potencial_inversion": "LOCAL COMERCIAL EN ALQUILER – PONTEVEDRA, MERLO\nUbicación: De los Franceses 4391, Pontevedra, Partido de Merlo, Provincia de Buenos Aires.\nPrecio: $ 550.000 / mes.\n\nDescripción General:\nExcelente oportunidad comercial en Pontevedra. Se ofrece en alquiler local a estrenar, listo para iniciar actividades comerciales o profesionales sin necesidad de refacciones previas. Su distribución rectangular optimiza cada metro cuadrado disponible, permitiendo una fácil adaptación a múltiples rubros.\n\nCaracterísticas Principales:\n• Superficie total: 32 m² aproximados.\n• Medidas: 4 metros de frente por 8 metros de fondo (aprox.).\n• Estado: A estrenar (sin uso previo).\n• Distribución: Salón principal de planta libre, amplio y luminoso.\n• Sanitarios: 1 baño completo instalado.\n\nCondiciones y Requisitos:\n• Contrato por 2 años (informar el rubro).\n• Aumento: Cuatrimestral regido por IPC con un mínimo del 10 %.\n• Ingreso: Mes de ingreso ($550.000) + Mes de depósito ($550.000) + Mes de honorarios inmobiliarios ($550.000).\n• Garantías: 3 recibos de sueldo que dupliquen mínimamente el valor del alquiler (pedido de informes crediticios a cargo del inquilino), Garantía propietaria (si es vivienda familiar, queda a cargo del inquilino el gasto del acta notarial de inembargabilidad e inejecutabilidad de la vivienda – Ley N° 15.638), o Seguro de Caución.\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\nMatrícula profesional: 1048 CDMDLM.",
    "renta_estimada": "$ 550.000 / mes",
    "destinos": [
      "Comercial",
      "Profesional",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "De los Franceses 4391, Pontevedra, Merlo, Provincia de Buenos Aires, Argentina",
    "slug": "local-comercial-de-los-franceses-4391-pontevedra-alquiler"
  },
  {
    "id": 52,
    "nombre": "Local Comercial en Alquiler – Av. Otero 2294",
    "tipo": "Comercial",
    "precio": 700000,
    "ubicacion": "Pontevedra",
    "direccion": "Avenida Otero 2294, Pontevedra, Partido de Merlo, Provincia de Buenos Aires",
    "superficie": "Salón 5x7 m (35 m² aprox.) + Depósito",
    "estado": "Bueno",
    "habitaciones": 1,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_11_PORTADA_.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_01_1.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_02_2.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_03_3.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_04_4.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_05_5.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_06_6.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_07_7.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_08_8.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_09_9.jpg",
      "assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_10_10.jpg"
    ],
    "video": "",
    "potencial_inversion": "LOCAL COMERCIAL EN ALQUILER — PONTEVEDRA, PARTIDO DE MERLO\nUbicación: Avenida Otero 2294, Pontevedra, Partido de Merlo, Provincia de Buenos Aires.\n\nExcelente oportunidad comercial sobre avenida de alto tránsito y gran visibilidad. El inmueble se entrega listo para adaptar a diversos rubros comerciales o profesionales.\n\nCaracterísticas del inmueble:\n• Salón principal de aproximadamente 5 x 7 metros.\n• Cuarto de guardado / depósito.\n• Baño.\n• Destino: Exclusivamente comercial / profesional.\n\nCondiciones de contratación:\n• Valor mensual: $700.000.\n• Plazo del contrato: 24 meses (2 años).\n• Actualización: Cuatrimestral por Índice de Precios al Consumidor (IPC), con un incremento mínimo del 10%.\n\nRequisitos de ingreso:\nMes de adelanto, mes de depósito en garantía, honorarios inmobiliarios, garantía propietaria o seguro de caución o 3 recibos de sueldo (que dupliquen como mínimo el valor del alquiler), informes crediticios/registrales, certificación de firmas en escribanía, seguro contra incendios y responsabilidad civil.\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\nMatrícula profesional: 1048 CDMDLM.",
    "renta_estimada": "$ 700.000 / mes",
    "destinos": [
      "Comercial",
      "Profesional",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Avenida Otero 2294, Pontevedra, Merlo, Provincia de Buenos Aires, Argentina",
    "slug": "local-comercial-av-otero-2294-pontevedra-alquiler"
  },
  {
    "id": 51,
    "nombre": "Departamento 2 Ambientes Amoblado – Canning Center",
    "tipo": "Departamento",
    "precio": 1300000,
    "ubicacion": "Canning",
    "direccion": "Canning Center, Canning, Buenos Aires",
    "superficie": "2 Ambientes (Amoblado + Cochera y Baulera)",
    "estado": "Excelente",
    "habitaciones": 1,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_01_1.jpg",
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_02_2.jpg",
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_03_3.jpg",
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_04_4.jpg",
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_05_5.jpg",
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_06_6.jpg",
      "assets/imagenes/Canning/Alquiler/Canning/wm_limpia_07_7.jpg"
    ],
    "video": "",
    "potencial_inversion": "Alquiler | Departamento 2 Ambientes Amoblado en Canning Center\nPrecio: $ 1.300.000 / mes\n\nViví con el confort y la comodidad que ofrece uno de los complejos más exclusivos de Canning.\nEste moderno departamento de 2 ambientes se entrega totalmente amoblado y equipado. Cuenta con un luminoso living-comedor con cocina integrada, dormitorio con placard, baño completo y balcón con excelente ventilación e iluminación natural. Además, incluye cochera y baulera, aires acondicionados en todos los ambientes y cortinas instaladas.\nCanning Center combina diseño, calidad y una ubicación estratégica, ofreciendo seguridad permanente, piscina climatizada, solárium, dos salones de usos múltiples (SUM), seis ascensores de última generación y un completo paseo comercial con primeras marcas y servicios.\nLa unidad se distingue por sus terminaciones de calidad, con pisos de porcelanato, aberturas de PVC con doble vidrio hermético (DVH) para un excelente aislamiento térmico y acústico, y balcón semicubierto con conexión para parrilla a gas.\n\nIVANA MOLINA & ASOC. BIENES RAÍCES\nMartillera y Corredora Pública – Mat. 1048\nColegio de Martilleros de La Matanza",
    "renta_estimada": "$ 1.300.000 / mes",
    "destinos": [
      "Vivienda",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Canning Center, Mariano Castex, Canning, Provincia de Buenos Aires, Argentina",
    "slug": "depto-2-ambientes-amoblado-canning-center-alquiler"
  },
  {
    "id": 50,
    "nombre": "Casa de Campo en Alquiler con Pileta – Gorostiaga",
    "tipo": "Casa Quinta",
    "precio": 1300000,
    "ubicacion": "20 de Junio",
    "direccion": "Av. José B. Gorostiaga, 20 de Junio, La Matanza",
    "superficie": "5.000 m²",
    "estado": "Muy Bueno",
    "habitaciones": 3,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_26_PORTADA.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_01_1.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_02_2_1.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_03_2_2.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_04_2.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_05_3.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_06_4.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_07_5.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_08_6.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_09_7_1.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_10_7.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_11_8.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_12_9.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_13_10.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_14_11.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_15_12.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_16_13.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_17_14.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_18_15.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_19_16.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_20_17.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_21_18.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_22_19.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_23_20.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_24_21.jpg",
      "assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_25_22.jpg"
    ],
    "video": "",
    "potencial_inversion": "CASA DE CAMPO EN ALQUILER CON PILETA – 20 DE JUNIO\nIDEAL PARA VIVIENDA PERMANENTE\n\nUBICACIÓN:\nAv. José B. Gorostiaga, 20 de Junio, partido de La Matanza.\n\nDESCRIPCIÓN DE LA PROPIEDAD:\n\nExcelente casa de campo ubicada en un entorno natural, ideal para quienes buscan tranquilidad, amplitud y contacto con la naturaleza, sin renunciar a las comodidades de una vivienda permanente.\n\nLa propiedad se desarrolla sobre un amplio terreno de aproximadamente 5.000 m², con añosa arboleda, espacios parquizados y cerco perimetral.\n\nCARACTERÍSTICAS DEL EXTERIOR:\n\n- Terreno de aproximadamente 5.000 m².\n- Añosos árboles que brindan sombra y frescura.\n- Jardín parquizado.\n- Cerco perimetral de alambre de cinco hilos.\n- Acceso por calle de tierra mejorada, con ingreso mediante tranquera.\n- Piscina tipo tanque australiano de aproximadamente 6 metros de diámetro.\n- Parrilla y horno de barro.\n\nDISTRIBUCIÓN INTERIOR:\n\nAl ingresar a la vivienda nos encontramos con un acogedor hall de entrada, que da paso a los distintos ambientes de la propiedad.\n\nLa casa cuenta con una amplia cocina-comedor integrada, de concepto abierto y excelente iluminación natural. Se destaca su imponente hogar a leña, que aporta calidez y personalidad al ambiente.\n\nDispone de tres dormitorios cómodos y luminosos, pensados para brindar privacidad y tranquilidad.\n\nCompleta la distribución un baño amplio y funcional.\n\nSERVICIOS E INSTALACIONES:\n\n- Gas envasado.\n- Medidor de energía eléctrica individual.\n- Termotanque eléctrico.\n- Hogar a leña.\n\nCONDICIONES DE LOCACIÓN:\n\nDestino: Vivienda permanente.\nDuración del contrato: 2 años.\nPrecio mensual: $1.300.000.\n\nREQUISITOS DE INGRESO:\n\n- Primer mes de alquiler: $1.300.000.\n- Depósito en garantía: $1.300.000.\n- Honorarios inmobiliarios: $1.300.000.\n- Gastos administrativos adicionales, si correspondieran.\n\nTOTAL DE INGRESO: $3.900.000 más gastos administrativos, si los hubiese.\n\nGARANTÍAS:\n\n- Tres recibos de sueldo que, en conjunto, superen el valor mensual del alquiler.\n- Garantía propietaria.\n- Seguro de caución.\n\nACTUALIZACIÓN DEL ALQUILER:\n\nActualización semestral mediante índice IPC, contemplando un mínimo del 12 %, según las condiciones contractuales acordadas.\n\nIVANA MOLINA & ASOCIADOS – BIENES RAÍCES\n\nMatrícula profesional: 1048 CDMDLM.\n\nAVISO SOBRE EL MATERIAL VISUAL:\n\nAlgunas fotografías, imágenes o videos de esta publicación pueden haber sido generados, editados o mejorados mediante herramientas de inteligencia artificial (IA) con fines ilustrativos y de presentación comercial. El material visual es de carácter referencial y puede no representar exactamente las condiciones actuales de la propiedad. Se recomienda verificar las características personalmente durante la visita.",
    "renta_estimada": "$ 1.300.000 / mes",
    "destinos": [
      "Vivienda",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Av. Jose B. Gorostiaga, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-de-campo-gorostiaga-20-de-junio-alquiler"
  },
  {
    "id": 1,
    "nombre": "Casa Quinta en Venta – Ejército de los Andes",
    "tipo": "Casa Quinta",
    "precio": 160000,
    "ubicacion": "20 de Junio",
    "direccion": "Ejército de los Andes, entre 33 Orientales y Carhué, 20 de Junio",
    "superficie": "3.109 m² (120 m² cub.)",
    "estado": "Bueno",
    "habitaciones": 2,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_1.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_2.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_3.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_4.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_5.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_6.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_7.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_8.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_9.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_10.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_11.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_12.webp",
      "assets/imagenes/20-de-junio/venta/ejercito-de-los-andes-1/ejercito-de-los-andes_13.webp"
    ],
    "video": "",
    "potencial_inversion": "Casa quinta en venta en 20 de Junio – La Matanza\nPrecio: USD 160.000\n\nSe vende casa quinta ubicada sobre la calle Ejército de los Andes, entre 33 Orientales y Carhué, en la localidad de 20 de Junio, partido de La Matanza. Se encuentra en una zona residencial tranquila, a aproximadamente una hora de CABA por Acceso Oeste.\n\nLa propiedad cuenta con un amplio terreno de 3.109 m², con 37,50 metros de frente por 82,92 metros de fondo, rodeado de arboleda añosa y con pileta, ideal para disfrutar del aire libre, compartir momentos en familia y descansar en un entorno natural.\n\nLa vivienda principal tiene 120 m² cubiertos, con una construcción sólida, techos altos y cubierta exterior de tejas. Su distribución incluye living, comedor, cocina, dos dormitorios y baño completo.\n\nAdemás, dispone de un quincho independiente con baño propio y cuarto de guardado, ideal para reuniones, encuentros familiares y momentos con amigos.\n\nUna excelente oportunidad para quienes buscan amplitud, espacios verdes y tranquilidad, sin alejarse demasiado de la ciudad.\n\nIvana Molina – Bienes Raíces y Asociados\nMatrícula profesional N.º 1048.\n\n*Aviso: El video fue generado con inteligencia artificial con fines ilustrativos. Las imágenes pueden no representar fielmente las características reales de la propiedad.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Ejercito De Los Andes 498, B1786 20 De Junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "casa-quinta-ejercito-de-los-andes-venta"
  },
  {
    "id": 49,
    "nombre": "Casa Quinta en Venta – California 5900",
    "tipo": "Casa Quinta",
    "precio": 135000,
    "ubicacion": "20 de Junio",
    "direccion": "California 5900, 20 de Junio",
    "superficie": "2.600 m²",
    "estado": "Bueno",
    "habitaciones": 2,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/1.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/2.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/3.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/4.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/5.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/6.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/7.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/8.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/9.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/10.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/11.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/12.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/13.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/14.png",
      "assets/imagenes/20-de-junio/venta/CALIFORNIA- VENTA/15.png"
    ],
    "video": "",
    "potencial_inversion": "Casa Quinta En Venta - Terreno 2600 M2 - 20 De Junio\nCALIFORNIA 5900\nValor de venta: U$S 135.000\n\nCasa quinta en venta sobre amplio lote de 2.600 m². La propiedad se desarrolla en una sola planta y cuenta con un luminoso living comedor integrado. Dispone de una cocina amplia y funcional, dos dormitorios, baño completo y lavadero cubierto. Posee proyecto de ampliación en planta alta, aportando gran potencial de crecimiento y desarrollo a la propiedad.\n\nEn el exterior se destaca un gran parque arbolado, con abundante sombra natural. Además, posee dos piletas y un quincho con techo de paja, complementado con baño exterior.\n\n• Terreno de 2.600 m²\n• Acceso por ripio\n• Excelente entorno natural\n• Amplio parque y arboleda\n• Quincho y dos piletas\n\nIVANA MOLINA & ASOC. BIENES RAÍCES\nMat. 1048 - Colegio de Martilleros de La Matanza",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "California 5900, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-quinta-california-5900-venta"
  },
  {
    "id": 48,
    "nombre": "Casa en Venta – Del Porvenir 4354",
    "tipo": "Casa Quinta",
    "precio": 95000,
    "ubicacion": "Pontevedra",
    "direccion": "Del Porvenir 4354 (entre Cuba y Valparaíso), Pontevedra",
    "superficie": "374 m² (100 m² cub.)",
    "estado": "Bueno",
    "habitaciones": 4,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_28_PORTADA_.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_01_1.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_02_2.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_03_3.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_04_4.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_05_5.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_06_6.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_07_7.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_08_8.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_09_9.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_10_10.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_11_11.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_12_12.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_13_13.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_14_14.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_15_15.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_16_16.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_17_17.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_18_18.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_19_19.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_20_20.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_21_21.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_22_22.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_23_23.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_24_24.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_25_25.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_26_26.jpg",
      "assets/imagenes/pontevedra/venta/del-por-venir-4354/Del por venir ---_limpia_27_27.jpg"
    ],
    "video": "",
    "potencial_inversion": "CASA EN VENTA - PONTEVEDRA (Del Porvenir 4354)\nValor de contado: U$S 95.000\nPrecio de lista con financiación: U$S 105.000 (con posibilidad de financiar hasta el 40%)\n\nSe ofrece a la venta una cómoda propiedad ubicada sobre la calle Del Porvenir número 4354, entre Cuba y Valparaíso, con una superficie total de 374 metros cuadrados y aproximadamente 100 metros cuadrados edificados.\n\nLa distribución interior cuenta con cuatro dormitorios amplios y luminosos, dos baños completos (uno ubicado en el interior de la propiedad y el segundo en el área exterior), un cálido estar comedor equipado con hogar a leña y una cocina funcional. La construcción destaca por sus distinguidas aberturas de madera con vidrio repartido y la incorporación estratégica de claraboyas que otorgan iluminación natural cenital en los baños y en dos de las habitaciones.\n\nEn el sector exterior, el inmueble dispone de un amplio patio delantero y trasero, cochera techada para resguardo vehicular, un quincho con parrilla cubierta ideal para reuniones y un galpón o espacio de guardado independiente. El parque cuenta con una atractiva pileta con diseño en forma de corazón y una profundidad uniforme de 1,20 metros.\n\nEn cuanto a los servicios e infraestructura, la propiedad cuenta con conexión de gas natural y perforación de agua con bomba sumergible a 70 metros (sin cloacas). Asimismo, se destaca por ser APTA PARA CRÉDITO HIPOTECARIO y ofrece flexibilidad comercial, evaluando vehículos en parte de pago.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": true,
    "google_maps": "Del Porvenir 4354, Pontevedra, Merlo, Provincia de Buenos Aires, Argentina",
    "slug": "casa-del-por-venir-4354-pontevedra"
  },
  {
    "id": 47,
    "nombre": "Casa en Venta – Lucas Páez",
    "tipo": "Casa Quinta",
    "precio": 50000,
    "ubicacion": "20 de Junio",
    "direccion": "Lucas Páez, 20 de Junio",
    "superficie": "377 m² (67 m² cub.)",
    "estado": "A reciclar",
    "habitaciones": 2,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ03_WhatsApp_Image_2024-12-10_at_08_33_35.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ01_WhatsApp_Image_2024-12-10_at_08_33_31.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ02_WhatsApp_Image_2024-12-10_at_08_33_32.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ04_WhatsApp_Image_2024-12-10_at_08_33_36.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ05_WhatsApp_Image_2024-12-10_at_08_33_37.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ06_WhatsApp_Image_2024-12-10_at_08_33_38.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ07_WhatsApp_Image_2024-12-10_at_08_33_41.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ08_WhatsApp_Image_2024-12-10_at_08_33_43.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ09_WhatsApp_Image_2024-12-10_at_08_33_47.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ10_WhatsApp_Image_2024-12-10_at_08_33_48.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ11_WhatsApp_Image_2024-12-18_at_15_36_03.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ12_WhatsApp_Image_2024-12-18_at_15_36_04__1_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ13_WhatsApp_Image_2025-06-09_at_19_51_24__1_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ14_WhatsApp_Image_2025-06-09_at_19_51_24__2_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ15_WhatsApp_Image_2025-06-09_at_19_51_24__3_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ16_WhatsApp_Image_2025-06-09_at_19_51_24__4_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ17_WhatsApp_Image_2025-06-09_at_19_51_24__5_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ18_WhatsApp_Image_2025-06-09_at_19_51_24.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ19_WhatsApp_Image_2025-06-09_at_19_51_25__1_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ20_WhatsApp_Image_2025-06-09_at_19_51_25__2_.jpg",
      "assets/imagenes/20-de-junio/venta/L-Paez/wm_limpia_LPAEZ21_WhatsApp_Image_2025-06-09_at_19_51_26.jpg"
    ],
    "video": "",
    "potencial_inversion": "CASA EN VENTA - 20 DE JUNIO (Lucas Páez)\nValor de venta: U$S 50.000\n\nPropiedad con gran potencial para reciclar en excelente ubicación, a metros del asfalto y de la estación del tren. De construcción tradicional y estilo rústico, presenta paredes de ladrillo visto pintadas, aberturas con rejas de seguridad y postigones de madera. Se desarrolla sobre un lote de 377 m² totales con 67 m² cubiertos, destacándose por su importante arboleda añosa con ejemplares de palmera, araucaria y nogal.\n\nEn su interior dispone de un comedor amplio con hogar a leña, cocina independiente, dos dormitorios y un baño completo. El inmueble cuenta con instalación eléctrica renovada hace 4 años, y perforación de agua realizada hace 5 años. El exterior ofrece circulación peatonal con piso de ladrillos, ingreso para vehículo, parrilla techada y horno de barro. Una propuesta funcional que combina conectividad inmediata, servicios actualizados y un entorno natural consolidado.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Lucas Paez, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-lucas-paez-20-de-junio"
  },
  {
    "id": 46,
    "nombre": "Terreno en Venta + Casa a Terminar – Cañuelas",
    "tipo": "Lote",
    "precio": 50000,
    "ubicacion": "Cañuelas",
    "direccion": "Juana Azurduy (entre Tita Merello y Remedios de Escalada), Cañuelas",
    "superficie": "585 m² (120 m² constr.)",
    "estado": "Bueno",
    "habitaciones": 2,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/Caniuelas/canuelas/wm_limpia_04_PORTADA.jpg",
      "assets/imagenes/Caniuelas/canuelas/wm_limpia_01_1.jpg",
      "assets/imagenes/Caniuelas/canuelas/wm_limpia_02_2.jpg",
      "assets/imagenes/Caniuelas/canuelas/wm_limpia_03_3.jpg"
    ],
    "video": "",
    "potencial_inversion": "TERRENO EN VENTA + CASA A TERMINAR EN CAÑUELAS\nValor de venta: U$S 50.000\n\nExcelente oportunidad de inversión. Se ofrece terreno con casa en construcción a terminar en la localidad de Cañuelas, ubicado sobre la calle Juana Azurduy, entre Tita Merello y Remedios de Escalada.\n\n• Superficie total: 585 m²\n• Superficie construida: 120 m²\n• Distribución: 2 habitaciones y 2 baños, cocina comedor, platea y carpeta.\n• Servicios: Cuenta con agua y medidor de luz instalado.\n• Cerramiento y accesos: Perímetro íntegramente delimitado con alambrado olímpico en excelente estado, portón de acceso peatonal y portón independiente para ingreso vehicular.\n\nIdeal para proyectar y finalizar a medida en una zona en constante crecimiento.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 – Colegio de Martilleros de La Matanza.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Juana Azurduy, Canuelas, Provincia de Buenos Aires, Argentina",
    "slug": "terreno-casa-a-terminar-juana-azurduy-canuelas"
  },
  {
    "id": 45,
    "nombre": "Casa en Venta – Sanabria 3784",
    "tipo": "Casa Quinta",
    "precio": 50000,
    "ubicacion": "González Catán",
    "direccion": "Sanabria 3784, González Catán",
    "superficie": "240 m² (150 m² cub.)",
    "estado": "Bueno",
    "habitaciones": 2,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_25_PORTADA_.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_01_1.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_02_2.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_03_3.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_04_4.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_05_5.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_06_6.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_07_7.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_08_8.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_09_9.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_10_10.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_11_11.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_12_12.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_13_13.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_14_14.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_15_15.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_16_16.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_17_17.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_18_18.jpeg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_19_19.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_20_20.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_21_21.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_22_22.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_23_23.jpg",
      "assets/imagenes/gonzalez-catan/venta/Sanabria Catan !/Sanabria Catan nuevas_limpia_24_24.jpg"
    ],
    "video": "",
    "potencial_inversion": "Casa en venta – Sanabria 3784, González Catán\nValor de venta: U$S 50.000\n\nPresentamos una excelente oportunidad inmobiliaria sobre un lote total de 240 m², con aproximadamente 150 m² cubiertos distribuidos en ambientes funcionales y de gran versatilidad.\n\nCaracterísticas principales:\n• Acceso y cochera: Frente con portón de chapa y espacio cubierto para el resguardo de dos vehículos.\n• Área social: Cocina independiente y amplio comedor con excelente distribución de espacios.\n• Dormitorio principal: Habitación matrimonial que incorpora un entrepiso de madera con ventilación natural, ideal para adaptar como segundo dormitorio, espacio de estudio o sector multifunción.\n• Baño, antebaño y altillo: Baño completo complementado por un antebaño de generosas dimensiones (con potencial para uso como vestidor o habitación auxiliar) que cuenta además con espacio de altillo.\n• Espacio exterior: Patio al contrafrente de 5 x 10 metros aproximadamente.\n\nUna propiedad sólida y versátil, adecuada tanto para vivienda familiar como para proyecto de inversión.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Sanabria 3784, González Catán, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-sanabria-3784-gonzalez-catan"
  },
  {
    "id": 44,
    "nombre": "Casa Quinta 33 Orientales 2165",
    "tipo": "Casa Quinta",
    "precio": 290000,
    "ubicacion": "20 de Junio",
    "direccion": "33 Orientales 2165, 20 de Junio",
    "superficie": "2.695 m² (350 m² cub.)",
    "estado": "Excelente",
    "habitaciones": 5,
    "banos": 4,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_01_1.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_02_2.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_03_3.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_04_4.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_05_5.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_06_6.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_07_7.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_08_8.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_09_9.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_10_10.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_11_11.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_12_12.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_13_13.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_14_14.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_15_15.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_16_16_-_a.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_17_16.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_18_17.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_19_18.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_20_19.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_21_20.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_22_21.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_23_22.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_24_23.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_25_24.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_26_25.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_27_26.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_28_27.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_29_28.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_30_29.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_31_30.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_32_31.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_33_32.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_34_33.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_35_34.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_36_35.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_37_36.webp",
      "assets/imagenes/20-de-junio/venta/33 orientales 2165 -- venta /33 orientales 2165 -- Venta_limpia_38_37.webp"
    ],
    "video": "",
    "potencial_inversion": "CASA QUINTA EN VENTA EN 20 DE JUNIO\n\nSuperficie total: 2.695 m² | Superficie cubierta: 350 m²\n\nPropiedad de amplias dimensiones ideal para familias numerosas o con capacidad para hospedar holgadamente hasta 10 personas. Desarrollada sobre un terreno de 37 metros de frente por 71 metros de fondo, la vivienda destaca por su fachada revestida en piedra, doble ingreso en los extremos del lote y acceso principal central.\n\n• Gran living comedor con salamandra empotrada a leña y ventanales panorámicos hacia el parque y la piscina.\n• Cocina independiente con mesada de Neolith, anafe cerámico, horno empotrado y mobiliario bajo mesada en melamina.\n• Lavadero independiente con mesada de granito Gris Mara.\n• 5 dormitorios amplios y luminosos, destacándose la suite principal con vestidor y baño privado.\n• 4 baños en total (suite principal, baño completo de uso general, baño en quincho cubierto y baño exterior contiguo).\n• Todos los ambientes interiores con aire acondicionado frío/calor.\n• Parque con arboleda añosa, piscina de 37 m² con playa húmeda y solárium atérmico.\n• Cancha multipropósito (fútbol, tenis y vóley), fogonero y horno de barro.\n• Quincho cubierto equipado con cocina, parrilla y baño.\n• Cochera para cuatro vehículos (dos cubiertas y dos semicubiertas).\n• Planos de la edificación actualmente en trámite.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "33 Orientales 2165, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-quinta-33-orientales-2165"
  },
  {
    "id": 43,
    "nombre": "Casa Quinta Alquiler Temporario – Manuel Antonio Castro",
    "tipo": "Casa Quinta",
    "precio": 0,
    "ubicacion": "20 de Junio",
    "direccion": "Manuel Antonio Castro, 20 de Junio",
    "superficie": "Parque arbolado con pileta",
    "estado": "Excelente",
    "habitaciones": 1,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_D_NQ_NP_2X_905753-MLA48916166636_012022-F.webp",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-09-08 at 11.35.37.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-09-08 at 11.35.39.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.02.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.03.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.04.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.07.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.07 (1).jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.08.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.08 (1).jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.09.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.10.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.10 (1).jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.11.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.11 (1).jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.12.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.12 (1).jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.13.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.14.jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.14 (1).jpeg",
      "assets/imagenes/20-de-junio/alquiler/Manuel antonio castro alquiler temporal/wm_WhatsApp Image 2025-11-28 at 13.23.15.jpeg"
    ],
    "video": "",
    "potencial_inversion": "CASA QUINTA EN ALQUILER TEMPORARIO – 20 DE JUNIO, LA MATANZA\n\nDisfrutá de una estadía en un entorno natural y tranquilo en esta casa quinta ubicada en 20 de Junio, partido de La Matanza. Ideal para vacaciones, escapadas de fin de semana o días de descanso.\n\nCARACTERÍSTICAS DE LA PROPIEDAD:\n• Dormitorio principal: habitación matrimonial con baño completo en suite.\n• Living comedor: ambiente amplio con espacio para alojar a 2 personas adicionales.\n• Cocina comedor: totalmente amueblada y equipada con vajilla, artefactos y utensilios de cocina.\n• Baños: 2 baños completos, uno en suite y otro de uso general.\n• Parque y pileta: amplio parque arbolado con pileta de natación en buen estado de mantenimiento.\n• Parrilla: sector equipado para disfrutar comidas al aire libre.\n• Seguridad y acceso: propiedad cercada en todo su perímetro, con portón de ingreso sobre calle principal.\n\nCONDICIONES DEL ALQUILER TEMPORARIO:\n• Modalidad: alquiler temporario por quincena o mes.\n• Horarios: Ingreso 10:00 hs. | Egreso 18:00 hs.\n• Servicios incluidos: productos para el mantenimiento de la pileta y servicio de limpieza.\n• Depósito de garantía e inventario firmado al ingresar.\n\nPRESUPUESTO Y DISPONIBILIDAD:\nEl presupuesto se conversa exclusivamente por privado. Consultanos para conocer las tarifas y fechas disponibles.\n\nIVANA MOLINA BIENES RAÍCES Y ASOCIADOS\nMatrícula 1048 CDMDLM.",
    "renta_estimada": "Consultar por privado",
    "destinos": [
      "Alquiler",
      "Vivienda"
    ],
    "moneda": "USD",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Manuel Antonio Castro, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "casa-quinta-manuel-antonio-castro-alquiler-temporario"
  },
  {
    "id": 42,
    "nombre": "Terreno Urien – 2.695 m²",
    "tipo": "Lote",
    "precio": 120000,
    "ubicacion": "20 de Junio",
    "direccion": "Urien, 20 de Junio",
    "superficie": "2.695 m²",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM.jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM (1).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM (2).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM (3).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM (4).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM (5).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.15 PM (6).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM.jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (1).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (2).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (3).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (4).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (5).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (6).jpeg",
      "assets/imagenes/20-de-junio/venta/Urien venta/WhatsApp Image 2026-11-02 at 11.33.16 PM (7).jpeg"
    ],
    "video": "",
    "potencial_inversion": "TERRENO EN VENTA – 20 DE JUNIO – 2.695 M²\n\n¿Buscás el lugar perfecto para tu próximo proyecto o para disfrutar de la naturaleza?\n\nTe presentamos este amplio terreno de 2.695 m², ubicado sobre la calle Urien, en la localidad de 20 de Junio.\n\nCARACTERÍSTICAS:\n• Terreno totalmente parquizado.\n• Arboleda añosa y consolidada.\n• Gran amplitud y privacidad.\n• Construcción existente con amplio taller y baño propio.\n• Edificación a reciclar, ideal para depósito, quincho o espacio de trabajo.\n\nUn entorno natural y tranquilo, ideal para proyectar la casa de tus sueños o desarrollar tu propio espacio de descanso.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Urien, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "terreno-urien-2695m-20-de-junio"
  },
  {
    "id": 41,
    "nombre": "Casa Quinta en Alquiler – Marcos Paz",
    "tipo": "Casa Quinta",
    "precio": 900000,
    "ubicacion": "Marcos Paz",
    "direccion": "Rubén Durero 290 (entre Berni y Toulouse), Marcos Paz",
    "superficie": "Parque con piscina 4x8 m",
    "estado": "Excelente",
    "habitaciones": 2,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_01_1.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_02_3.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_03_4.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_04_5.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_05_6.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_06_6_1_.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_07_7.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_08_7_1_.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_09_8.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_10.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_10_9.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_12_11.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_13_12.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_14_13.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_15_14.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_16_15.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_17_16.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_18_17.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_19_18.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_20_19.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_21_20.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_22_21.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_23_22.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_24_23.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_25_25.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_26_26.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_27_27.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_28.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_29_29.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_30_30.webp",
      "assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_31_31.webp"
    ],
    "video": "",
    "potencial_inversion": "CASA QUINTA EN ALQUILER - MARCOS PAZ\n\nUbicación: Rubén Durero 290 (Entre Berni y Toulouse) - Ruta 3 Km 48, Marcos Paz. Excelente entorno residencial y de fácil acceso.\nValor de alquiler: $ 900.000.- mensuales.\n\nDescripción de la propiedad:\n• Superficie desarrollada con excelente luminosidad natural y ventilación en todos sus ambientes.\n• Dos amplias habitaciones de cómoda distribución.\n• Altillo de gran versatilidad, apto para múltiples destinos (playroom, espacio de trabajo o baulera).\n• Amplia galería semicubierta.\n• Cocina comedor integrada, funcional y de buenas dimensiones.\n• Baño completo instalado con todos sus artefactos.\n• Parque totalmente parquizado, consolidado y arbolado.\n• Piscina emplazada de 4x8 aprox., en el sector exterior, lista para su uso.\n\nCONDICIONES DEL CONTRATO:\n• Plazo de contrato: 2 años.\n• Actualización: Cuatrimestral.\n• Índice de ajuste: Según IPC (Índice de Precios al Consumidor), con un ajuste mínimo del 10% cuatrimestral.\n\nGARANTÍAS ACEPTADAS (presentar una de las siguientes opciones):\n• Opción 1: 3 recibos de sueldo que dupliquen, como mínimo, el valor del alquiler mensual.\n• Opción 2: Garantía propietaria.\n• Opción 3: Seguro de caución.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM",
    "renta_estimada": "$ 900.000 / mes",
    "destinos": [
      "Vivienda",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Ruben Durero 290, Marcos Paz, Provincia de Buenos Aires, Argentina",
    "slug": "casa-quinta-ruben-durero-marcos-paz"
  },
  {
    "id": 40,
    "nombre": "Manuel Castro 775",
    "tipo": "Casa Quinta",
    "precio": 128000,
    "ubicacion": "20 de Junio",
    "direccion": "Manuel Castro 775, 20 de Junio",
    "superficie": "1.512 m²",
    "estado": "Excelente",
    "habitaciones": 2,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_04_WhatsApp_Image_2026-10-26_at_18_08_09.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_01_WhatsApp_Image_2026-10-26_at_18_08_06.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_01_WhatsApp_Image_2026-10-26_at_18_09_11__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_02_WhatsApp_Image_2026-10-26_at_18_08_08__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_02_WhatsApp_Image_2026-10-26_at_18_09_12__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_03_WhatsApp_Image_2026-10-26_at_18_08_08.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_03_WhatsApp_Image_2026-10-26_at_18_09_12.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_05_WhatsApp_Image_2026-10-26_at_18_08_14.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_06_WhatsApp_Image_2026-10-26_at_18_09_04.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_07_WhatsApp_Image_2026-10-26_at_18_09_05__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_08_WhatsApp_Image_2026-10-26_at_18_09_05.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_09_WhatsApp_Image_2026-10-26_at_18_09_06__2_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_10_WhatsApp_Image_2026-10-26_at_18_09_06.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_11_WhatsApp_Image_2026-10-26_at_18_09_07__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_12_WhatsApp_Image_2026-10-26_at_18_09_07.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_13_WhatsApp_Image_2026-10-26_at_18_09_08__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_14_WhatsApp_Image_2026-10-26_at_18_09_08__2_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_15_WhatsApp_Image_2026-10-26_at_18_09_08.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_16_WhatsApp_Image_2026-10-26_at_18_09_09__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_17_WhatsApp_Image_2026-10-26_at_18_09_09.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_18_WhatsApp_Image_2026-10-26_at_18_09_10__1_.jpg",
      "assets/imagenes/20-de-junio/venta/Manuel Castro - 775/wm_limpia_19_WhatsApp_Image_2026-10-26_at_18_09_10.jpg"
    ],
    "video": "",
    "potencial_inversion": "Casa quinta en venta 20 de Junio sobre lote de 1.512 m² (25,5 m x 55 m). Parque soñado de 1.403 m² con arboleda añosa y excelente ubicación a solo 50 metros del asfalto. Cuenta con 77 m² cubiertos y 32 m² semicubiertos: living comedor amplio y muy luminoso con vista al verde, 2 habitaciones con gran luz natural, 1 baño completo, quincho/galería con parrilla y piscina de 10 x 4 m.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Manuel Castro 775, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "manuel-castro-775"
  },
  {
    "id": 39,
    "nombre": "Terreno Camilo Torres y Manuel Rico",
    "tipo": "Lote",
    "precio": 63000,
    "ubicacion": "20 de Junio",
    "direccion": "Camilo Torres y Manuel Rico, 20 de Junio",
    "superficie": "1.100 m²",
    "estado": "Excelente",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.52.jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.53 (1).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.53 (2).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.53 (3).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.53.jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.54 (1).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.54 (2).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.54 (3).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.54.jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.55 (1).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.55 (2).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.55 (3).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.55.jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.56 (1).jpeg",
      "assets/imagenes/20-de-junio/venta/Camilo torres manuel rico marca de agua/wm_WhatsApp Image 2026-10-16 at 16.26.56.jpeg"
    ],
    "video": "",
    "potencial_inversion": "Excelente Oportunidad en 20 de Junio – Amplio Terreno de 1.100 m² sobre Camilo Torres y Manuel Rico. Ideal para desarrollo residencial, emprendimiento o casa de fin de semana. Estado de subdivisión aprobado con estudio técnico favorable.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Inversión",
      "Vivienda"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Camilo Torres y Manuel Rico, 20 de Junio, La Matanza, Provincia de Buenos Aires, Argentina",
    "slug": "terreno-camilo-torres-y-manuel-rico"
  },
  {
    "id": 37,
    "nombre": "Carlos Cassafouth 541",
    "tipo": "Casa Quinta",
    "precio": 250000,
    "ubicacion": "20 de Junio",
    "direccion": "Carlos Cassafouth 541, 20 de Junio",
    "superficie": "1.500 m² (lote) - 285 m² (cubiertos)",
    "estado": "Excelente/Moderno",
    "habitaciones": 3,
    "banos": 3,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_Pileta 1.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_Pileta 2.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_Quitar Auto 1.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_Quitarpersonacomedor.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.16 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.16 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.18 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.18 PM (4).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.19 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.19 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.19 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.19 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.20 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.20 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.20 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.21 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.21 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.21 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.21 PM (4).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.21 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.22 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.22 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.22 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.23 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.23 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.23 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.24 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.24 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.24 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.25 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.25 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.25 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.25 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.26 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.26 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.26 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.26 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.27 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.27 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.27 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.27 PM (4).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.27 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.28 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.28 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.28 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.28 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.29 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.29 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.29 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.29 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.30 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.30 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.30 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.30 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.31 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.31 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.31 PM (3).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.31 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.32 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.32 PM (2).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.32 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.33 PM (1).webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_WhatsApp Image 2026-10-05 at 5.34.33 PM.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_pileta 3.webp",
      "assets/imagenes/20-de-junio/venta/carlos-cassafouth-541/Cassafouth 541_quiatrperson.webp"
    ],
    "video": "",
    "potencial_inversion": "Casa quinta moderna con 9 años de antigüedad, sobre lote de 1.500 m². Cuenta con portón automatizado, amplio ambiente integrado, living con salamandra, cocina completa con mesada de mármol. Quincho integrado con parrilla y mesada. Tres dormitorios (principal en suite con vestidor), 3 baños (2 completos, 1 toilette). Entrepiso, lavadero independiente, aberturas DVH. Galería exterior, pileta de 8x2m con hidromasaje y galpón exterior.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Carlos Cassafouth 541, 20 de Junio, Buenos Aires",
    "slug": "carlos-cassafouth-541"
  },
  {
    "id": 36,
    "nombre": "Terreno Río de Janeiro – 800 m²",
    "tipo": "Lote",
    "precio": 29000,
    "ubicacion": "Pontevedra",
    "direccion": "Río de Janeiro 3450, Pontevedra, Partido de Merlo, Buenos Aires",
    "superficie": "800 m²",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/RIO DE JANEIRO terreno/PORTADA.jpg",
      "assets/imagenes/pontevedra/venta/RIO DE JANEIRO terreno/1.jpg",
      "assets/imagenes/pontevedra/venta/RIO DE JANEIRO terreno/2.jpg",
      "assets/imagenes/pontevedra/venta/RIO DE JANEIRO terreno/3.png"
    ],
    "video": "",
    "potencial_inversion": "TERRENO EN VENTA 800 M2 - PONTEVEDRA\n\nTipo de operación: VENTA\n\nTerreno de 800 m2 totales.\n\nSuperficie:\nFrente: 17,90 m\nLaterales: 35,55 m\n\nPrecio de venta: USD 29.000\n\nDistancia al asfalto: 200 metros.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048",
    "renta_estimada": "Consultar",
    "destinos": [
      "Inversión",
      "Vivienda"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Río de Janeiro 3450, Pontevedra, Provincia de Buenos Aires, Argentina",
    "slug": "terreno-rio-de-janeiro"
  },
  {
    "id": 35,
    "nombre": "Río de Janeiro – Venta Todo (Depto + Galpón + Lote 800 m²)",
    "tipo": "Comercial",
    "precio": 125000,
    "ubicacion": "Pontevedra",
    "direccion": "Río de Janeiro 3450, Pontevedra, Partido de Merlo, Buenos Aires",
    "superficie": "800 m² tot. / 280 m² cub.",
    "estado": "Bueno",
    "habitaciones": 1,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_PORTADA.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_2.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_3.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_4.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_5.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_6.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_7.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_8.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_9.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_10.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_11.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_12.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_13.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_14.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_15.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_16.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_17.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_18.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_19.jpg",
      "assets/imagenes/pontevedra/venta/rio de janeiro Venta todo/wm_20.png"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en venta o alquiler en Pontevedra.\n\nLote de 800 m² totales, con 19,90 m de frente y 35,55 m de laterales, ubicado a solo 200 metros del asfalto y con acceso por ripio.\n\nLa propiedad cuenta con un departamento de aproximadamente 80 m², con 1 dormitorio, 1 baño, cocina, comedor, living, patio y una cochera.\n\nAdemás, dispone de un galpón de aproximadamente 100 m² y una construcción de aproximadamente 100 m² a terminar, ofreciendo múltiples posibilidades de uso y adaptación.\n\nIdeal para vivienda, inversión, depósito, taller, emprendimiento comercial o desarrollo de viviendas adicionales.\n\nSuperficie total: 800 m²\nSuperficie cubierta: 280 m²\n\nPrecio de venta: USD 125.000\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión",
      "Comercial"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Río de Janeiro 3450, Pontevedra, Provincia de Buenos Aires, Argentina",
    "slug": "rio-de-janeiro-venta-todo"
  },
  {
    "id": 34,
    "nombre": "Departamento 2 Ambientes – Río de Janeiro 3450",
    "tipo": "Departamento",
    "precio": 380000,
    "ubicacion": "Pontevedra",
    "direccion": "Río de Janeiro 3450, Pontevedra, Partido de Merlo, Buenos Aires",
    "superficie": "45 m² aprox",
    "estado": "Excelente",
    "habitaciones": 1,
    "banos": 1,
    "imagenes": [
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/PORTADA.jpeg",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_1.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_2.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_3.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_4.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_5.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_6.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_7.webp",
      "assets/imagenes/pontevedra/Alquiler/Departamento rio de janeiro/wm_8.webp"
    ],
    "video": "",
    "potencial_inversion": "ALQUILER DE DEPARTAMENTO 2 AMBIENTES - DESTINO VIVIENDA PERMANENTE\n\nPrecio: $ 380.000 / mes.\nUbicación: Río de Janeiro 3450, Pontevedra, Partido de Merlo, Buenos Aires.\n\nFuncional departamento de dos ambientes, ideal para quienes buscan comodidad y practicidad. Cuenta con una luminosa habitación, un amplio living, cocina-comedor integrada de diseño eficiente y baño completo. Sector exterior compartido.\n\nCondiciones:\n• Plazo de locación: 1 año\n• Actualización: Cuatrimestral por IPC (con ajuste mínimo del 10%)\n• Requisitos: Mes de ingreso ($380.000), mes de depósito ($380.000), honorarios inmobiliarios ($380.000). Total inicial aprox: $1.140.000 (más gastos e informes)\n• Garantías aceptadas: Garantía propietaria, 3 recibos de sueldo que dupliquen el alquiler o seguro de caución.\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMatrícula 1048 CDMDLM",
    "renta_estimada": "$ 380.000 / mes",
    "destinos": [
      "Vivienda",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Río de Janeiro 3450, Pontevedra, Provincia de Buenos Aires, Argentina",
    "slug": "depto-rio-de-janeiro-pontevedra"
  },
  {
    "id": 32,
    "nombre": "Depto 4 Ambientes Av. Rivadavia 14600",
    "tipo": "Departamento",
    "precio": 148000,
    "ubicacion": "Ramos Mejía",
    "direccion": "Av. Rivadavia 14600, Piso 1, Ramos Mejía, Partido de La Matanza",
    "superficie": "174 m²",
    "estado": "Excelente",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/PORTADA.jpeg",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM.webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (1).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (2).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (3).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (4).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (5).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (6).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (7).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (8).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (9).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (10).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (11).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (12).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (13).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (14).webp",
      "assets/imagenes/Ramos mejia/Depto av rivadavia 14600/WhatsApp Image 2026-09-08 at 3.12.42 PM (15).webp"
    ],
    "video": "",
    "potencial_inversion": "DEPARTAMENTO DE 4 AMBIENTES EN VENTA – RAMOS MEJÍA – BALCÓN TERRAZA Y ESPACIO PARA VEHÍCULO\n\nUSD 148.000\n\nDepartamento de 4 ambientes al frente, ubicado sobre Av. Rivadavia al 14600, Ramos Mejía, a solo 5 cuadras de la estación.\n\nLa propiedad se encuentra en primer piso por escalera y se destaca por sus ambientes amplios, su excelente distribución y una superficie total de 174 m², de los cuales 150 m² son cubiertos.\n\nCARACTERÍSTICAS:\n• 4 ambientes\n• 3 dormitorios\n• Living comedor\n• Cocina comedor\n• Baño completo\n• Lavadero independiente\n• Toilette\n• Espacio para escritorio\n• Amplio balcón terraza\n• Disposición al frente\n• Espacio común para guardar vehículo\n• 150 m² cubiertos\n• 174 m² totales\n• A 5 cuadras de la estación de Ramos Mejía\n\nSE ACEPTA VEHÍCULO DE ALTA GAMA Y/O PERMUTA POR PROPIEDAD DE MENOR VALOR.\n\nDISTRIBUCIÓN:\nCuenta con un amplio living comedor y una cómoda cocina comedor.\nDispone de 3 dormitorios, uno de ellos con espacio para escritorio, además de un baño completo.\nTambién posee lavadero independiente con toilette y un amplio balcón terraza, ideal para disfrutar del espacio exterior.\n\nUBICACIÓN:\nAv. Rivadavia 14600, piso 1, Ramos Mejía, Partido de La Matanza, G.B.A. Zona Oeste.\nExcelente ubicación sobre Av. Rivadavia, con rápido acceso a comercios, transporte público y a la estación de Ramos Mejía.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Av. Rivadavia 14600, Ramos Mejía, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "depto-av-rivadavia-14600"
  },
  {
    "id": 31,
    "nombre": "Excelente Lote 1.915 m² – Manuel Antonio Castro",
    "tipo": "Lote",
    "precio": 65000,
    "ubicacion": "20 de Junio",
    "direccion": "Manuel Antonio Castro (e/ Aroma y Copahue), 20 de Junio",
    "superficie": "1.915 m²",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/cosmeee_terreno/wm_Cosme-Terreno_Portada.webp",
      "assets/imagenes/20-de-junio/venta/cosmeee_terreno/wm_Cosme-Terreno_2.webp",
      "assets/imagenes/20-de-junio/venta/cosmeee_terreno/wm_Cosme-Terreno_4.webp",
      "assets/imagenes/20-de-junio/venta/cosmeee_terreno/wm_Cosme-Terreno_5.webp",
      "assets/imagenes/20-de-junio/venta/cosmeee_terreno/wm_Cosme-Terreno_7.webp"
    ],
    "video": "",
    "potencial_inversion": "¡Gran oportunidad de inversión en una de las zonas más tranquilas y verdes de 20 de Junio! Ubicado sobre la calle Manuel Antonio Castro (entre Aroma y Copahue), este excepcional terreno destaca por su entorno natural consolidado, su amplitud y su excelente frente. Superficie Total: 1.915 m² (37,50 m de frente por 51,08 m de fondo). Terreno totalmente parquizado, nivelado, con vegetación y árboles añosos que aportan sombra y privacidad. Completamente alambrado y delimitado. Zona residencial de quintas, ideal para desarrollo de vivienda permanente, casa de fin de semana o proyecto recreativo. IVANA MOLINA & ASOC. BIENES RAÍCES (MAT 1048).",
    "renta_estimada": "Consultar",
    "destinos": [
      "Inversión",
      "Vivienda"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Manuel Antonio Castro y Aroma, 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "lote-1915m-manuel-antonio-castro"
  },
  {
    "id": 30,
    "nombre": "La Camella",
    "tipo": "Casa Quinta",
    "precio": 750000,
    "ubicacion": "20 de Junio",
    "direccion": "Casaffouths 725, 20 de Junio, La Matanza",
    "superficie": "Parque arbolado",
    "estado": "Reservada",
    "habitaciones": 2,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_PORTADA.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_2.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_3.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_3(1).webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_4.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_5.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_6.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_7.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_9.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_10.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_11.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_12.webp",
      "assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_13.webp"
    ],
    "video": "",
    "potencial_inversion": "¡Alquiler de casa en 20 de Junio! Ideal para disfrutar de la tranquilidad, el verde y momentos en familia. Ubicación: Casaffouths 725, 20 de Junio, La Matanza (a solo 2 cuadras y media del asfalto). Amplio living comedor luminoso, cocina equipada con bajo mesada y alacena de algarrobo y mesada de granito, 2 habitaciones espaciosas + vestidor amplio, 2 baños completos, quincho con parrilla, pileta de 9 x 5 m (2,20 m de prof.) y gran parque con arboleda añosa.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Alquiler"
    ],
    "moneda": "ARS",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Carlos Casafoust 725, 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "la-camella-alquiler"
  },
  {
    "id": 28,
    "nombre": "Cassafousth Terreno",
    "tipo": "Lote",
    "precio": 55000,
    "ubicacion": "20 de Junio",
    "direccion": "Carlos Casafoust 630, 20 de Junio",
    "superficie": "1.500 m²",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_2_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_3_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_5_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_6_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_7_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_8_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_9_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/cassafousth-terreno-1/cassafousth_portada_1.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 55.000  OPORTUNIDAD | Lote de 1.500 m² con arboleda añosa en 20 de Junio  Ubicación: Cas...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Carlos Casafoust 630, B1786ayl 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "cassafousth-terreno"
  },
  {
    "id": 27,
    "nombre": "Terreno_Venta_Pabloceretti_20Dejunio_Lamatanza",
    "tipo": "Lote",
    "precio": 38000,
    "ubicacion": "20 de Junio",
    "direccion": "Pablo Ceretti 1673, 20 de Junio",
    "superficie": "900 m²",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-venta-pabloceretti-20dejunio-lamatanza-1/ajustes-de-nitidez-y-temperatura.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-venta-pabloceretti-20dejunio-lamatanza-1/foto-2.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-venta-pabloceretti-20dejunio-lamatanza-1/foto-3.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-venta-pabloceretti-20dejunio-lamatanza-1/foto-4.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 38.000  Terreno en Venta – Pablo Ceretti, 20 de Junio Ubicación: Calle Pablo Ceretti, en...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Pablo Ceretti 1673, B1786 20 de junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "terreno-pablo-ceretti"
  },
  {
    "id": 26,
    "nombre": "Terreno Alejo Castex",
    "tipo": "Lote",
    "precio": 155000,
    "ubicacion": "20 de Junio",
    "direccion": "Alejo Castex 1133, 20 de Junio",
    "superficie": "3000 m²",
    "estado": "Bueno",
    "habitaciones": 0,
    "banos": 0,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-alejo-castex-1_1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-manual-antonio-castro-y-1200-pasodeloslibres-1.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-manual-antonio-castro-y-1200-pasodeloslibres-2.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-manual-antonio-castro-y-1200-pasodeloslibres-portada.webp",
      "assets/imagenes/20-de-junio/venta/terrenos/terreno-alejo-castex-portada_1.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 155.000  TERRENO 3000 m² ALEJO CASTEX, 20 DE JUNIO, LA MATANZA  Se venden dos terrenos c...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Alejo Castex 1133, B1786 20 de junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "terreno-alejo-castex"
  },
  {
    "id": 25,
    "nombre": "Casa Quinta La Rosalia",
    "tipo": "Casa Quinta",
    "precio": 75000,
    "ubicacion": "20 de Junio",
    "direccion": "Ejército De Los Andes y California 20, 20 de Junio",
    "superficie": "3.251 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_PORTADAA.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.44.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.46.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.47.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.48.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.49 (1).webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.49.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.51.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.52.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.53.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.54.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.55.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.56.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.58.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.22.59.webp",
      "assets/imagenes/20-de-junio/venta/departamento-independiente-la-rosalia/wm_WhatsApp Image 2026-09-23 at 16.23.00.webp"
    ],
    "video": "",
    "potencial_inversion": "¡OPORTUNIDAD EN 20 DE JUNIO, LA MATANZA!\n\nPresentamos esta casa quinta ubicada en una tranquila zona de 20 de Junio, La Matanza, con ingreso totalmente independiente por calle Copahue.\n\nLa propiedad se encuentra emplazada sobre un lote de aproximadamente **900 m²**, con **24 metros de frente por 37,5 metros de largo**, ofreciendo amplios espacios exteriores y gran potencial.\n\n### CASA QUINTA\n\nCuenta con una superficie cubierta de **41 m²**, distribuidos en un ambiente funcional y luminoso con:\n\n• 2 dormitorios\n• Cocina, comedor y living integrados\n• Baño\n• Ingreso totalmente independiente\n• Piscina de fibra de vidrio propia\n• Perforación de agua\n• Medidor de luz individual\n\nUna alternativa interesante tanto para vivienda como para inversión.\n\n### FICHA TÉCNICA\n\n• Ubicación: Copahue esq. Manuel Rico, 20 de Junio, La Matanza\n• Superficie del terreno: 900 m² aprox.\n• Frente: 24 m\n• Largo: 37,5 m\n• Superficie cubierta: 41 m²\n• 2 dormitorios\n• Piscina de fibra de vidrio\n• Servicios independientes\n• Entrada independiente por calle Copahue\n\nIVANA MOLINA & ASOCIADOS BIENES RAÍCES\nMAT. 1048 – CDMDLM",
    "renta_estimada": "",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Ejercito De Los Andes, California 20, B1786 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "departamento-independiente-la-rosalia"
  },
  {
    "id": 22,
    "nombre": "Urien Casa Quinta 20 De Junio",
    "tipo": "Casa Quinta",
    "precio": 149000,
    "ubicacion": "20 de Junio",
    "direccion": "Urien S/N, 20 de Junio",
    "superficie": "1.500 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/Portada.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/1.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/2.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/3.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/4.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/5.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/6.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/7.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/8.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/9.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/10.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/11.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/12.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/13.webp",
      "assets/imagenes/20-de-junio/venta/urien-casa-quinta-20-de-junio-1/14.webp"
    ],
    "video": "",
    "potencial_inversion": "Hermosa casa de ladrillo a la vista, techos de teja y garage cubierto para 3 vehículos. Cuenta con 200 m² de superficie cubierta sobre un amplio terreno de 1.500 m².\n\nEn planta alta dispone de 2 habitaciones, un baño y una sala de estar tipo living. Excelente iluminación y ventilación natural gracias a la distribución de sus aberturas.\n\nEn planta baja cuenta con 2 habitaciones, un baño, cocina completa, comedor y living integrados en un amplio ambiente.\n\nAdemás, posee un quincho de 9 x 7,50 m con lavadero y baño.\n\nPileta de aproximadamente 15 x 5 metros con playa húmeda.\n\nExcelente ubicación: se encuentra a una cuadra y media del asfalto y frente a la Subcomisaría de 20 de Junio. El acceso cuenta con proyección de asfaltado.\n\nSERVICIOS:\n\n* Luz eléctrica\n* WiFi y TV – Telecentro\n\nACLARACIONES:\n\n* Se vende con mobiliario.\n* Se escuchan ofertas.\n* SE ACEPTA DEPARTAMENTO EN PARTE DE PAGO EN ZONA OESTE O CABA.\n\nVALOR DE LA PROPIEDAD: U$S 149.000\n\nMOLINA IVANA & ASOC. BIENES RAÍCES\nMAT. 1048 – Colegio de Martilleros de La Matanza.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Urien Sn, 20 de junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "urien-casa-quinta"
  },
  {
    "id": 20,
    "nombre": "Cosquín 1120 – 20 de Junio",
    "tipo": "Casa Quinta",
    "precio": 250000,
    "ubicacion": "20 de Junio",
    "direccion": "Cosquín 1120, 20 de Junio",
    "superficie": "1.347 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 3,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/1.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/10.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/11.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/12.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/13.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/14.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/15.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/16.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/17.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/18.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/19.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/2.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/20.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/21.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/22.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/23.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/24.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/25.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/26.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/3.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/4.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/5.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/6.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/7.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/8.webp",
      "assets/imagenes/20-de-junio/venta/casaquinta_venta_cosquin1120_1347m2_aptocredito-1/9.webp"
    ],
    "video": "",
    "potencial_inversion": "Casa quinta en venta en 20 de Junio. Cuenta con 3 habitaciones de 4x4 m, una de ellas en suite, 2 baños completos y 1 toilette. Dispone de pileta, cocina-comedor, living integrado, galería con parrilla, cochera semicubierta y garage cubierto para 3 autos. La propiedad cuenta además con una pileta de 8x4 m con solárium de 3x3 m y sistema de riego en todo el terreno. Excelente ubicación. Toma en parte de pago departamento en Zona Oeste o Capital. Acepta permuta de mayor valor en Castelar, Ituzaingó o Parque Leloir. MOLINA IVANA & ASOC. BIENES RAÍCES",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": true,
    "google_maps": "Cosquin 1120, B1786 20 de junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "cosquin-1120"
  },
  {
    "id": 19,
    "nombre": "Quinta El Maestro",
    "tipo": "Casa Quinta",
    "precio": 125000,
    "ubicacion": "20 de Junio",
    "direccion": "El Maestro 892, 20 de Junio",
    "superficie": "2.600 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_portada.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/16.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/17.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/18.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/19.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/20.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_12.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_13-14.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_14.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_15.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_21.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_22.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_23.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_24.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_25.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_3.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_4.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_5.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_6.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_7.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_8.webp",
      "assets/imagenes/20-de-junio/venta/quinta-el-maestro/quinta-el-maestro_9.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 125.000  Casa Quinta en Venta – 20 de Junio (Calle El Maestro) Superficie y Entorno Únic...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "El Maestro 892, B1786bfd 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "quinta-el-maestro"
  },
  {
    "id": 16,
    "nombre": "Girardot 1345",
    "tipo": "Casa Quinta",
    "precio": 185000,
    "ubicacion": "20 de Junio",
    "direccion": "Girardot 1345, 20 de Junio",
    "superficie": "1.495 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/girardot-1345/1-2.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/10.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/11.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/12.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/2-3.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/3.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/4.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/5.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/6.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/7.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/8.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/9.webp",
      "assets/imagenes/20-de-junio/venta/girardot-1345/portada-2.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 185.000  Casa en venta en 20 de Junio, La Matanza – Dos casas quintas con ingresos indep...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Girardot 1345, B1786 20 De Junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "girardot-1345"
  },
  {
    "id": 15,
    "nombre": "Gibraltar 2 Pontevedra",
    "tipo": "Casa Quinta",
    "precio": 38000,
    "ubicacion": "Pontevedra",
    "direccion": "Gibraltar, Pontevedra",
    "superficie": "390 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/gibraltar 2 actualizadas/wm_Gibraltar 201_1_PORTADA.webp",
      "assets/imagenes/pontevedra/venta/gibraltar 2 actualizadas/wm_Gibraltar 202_1.webp",
      "assets/imagenes/pontevedra/venta/gibraltar 2 actualizadas/wm_Gibraltar 203_2.webp",
      "assets/imagenes/pontevedra/venta/gibraltar 2 actualizadas/wm_Gibraltar 204_5.webp",
      "assets/imagenes/pontevedra/venta/gibraltar 2 actualizadas/4.png"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en Pontevedra. Precio: USD 38.000  🏡 CASA EN VENTA | OPORTUNIDAD PARA INVERTIR O AMPLIAR  Si buscás una propiedad c...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Gibraltar, B1761 Pontevedra, Merlo, Provincia De Buenos Aires, Argentina",
    "slug": "gibraltar-2-pontevedra"
  },
  {
    "id": 14,
    "nombre": "Gibraltar 1 Pontevedra",
    "tipo": "Casa Quinta",
    "precio": 35000,
    "ubicacion": "Pontevedra",
    "direccion": "Gibraltar, Pontevedra",
    "superficie": "390 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/1.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/2.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/3.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/4.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/5.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/6.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/7.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/8.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/9.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/10.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/11.webp",
      "assets/imagenes/pontevedra/venta/Gibraltar 1 pontevedra/12.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en Pontevedra. Precio: USD 35.000  🏡 CASA EN VENTA | GRAN POTENCIAL PARA REFACCIONAR O AMPLIAR  ¡Una excelente opor...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Gibraltar, B1761 Pontevedra, Merlo, Provincia De Buenos Aires, Argentina",
    "slug": "gibraltar-1-pontevedra"
  },
  {
    "id": 12,
    "nombre": "Juan Pio Gana 4400",
    "tipo": "Casa Quinta",
    "precio": 38000,
    "ubicacion": "González Catán",
    "direccion": "Juan Pío Gana 4400, González Catán",
    "superficie": "300 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_d_705244-mla89580743718_082025-f.webp",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-36.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-37-1.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-37.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-38.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-40.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-41-1.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-41.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-43-1.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-43.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-45.jpeg",
      "assets/imagenes/gonzalez-catan/venta/juan-pio-gana-4400/juan-pio-gana_whatsapp-image-2026-02-18-at-10-17-47.jpeg"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en González Catán. Precio: USD 38.000  CASA CON GRAN FONDO LIBRE Y RENTA ACTIVA EN GONZÁLEZ CATÁN  Descubrí esta propie...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Juan Pío Gana 4400, B1759 González Catán, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "juan-pio-gana-4400"
  },
  {
    "id": 11,
    "nombre": "Leopardi Al 5800",
    "tipo": "Casa Quinta",
    "precio": 85000,
    "ubicacion": "González Catán",
    "direccion": "Giacomo Leopardi 5800, González Catán",
    "superficie": "1.135 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_17.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_1.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_10.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_11.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_12.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_13.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_14.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_15.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_16.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_18.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_19.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_2.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_20.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_21.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_3.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_4.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_5.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_6.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_7.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_8.webp",
      "assets/imagenes/gonzalez-catan/venta/leopardi-al-5800/leopardi-al-5800_9.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en González Catán. Precio: USD 85.000  QUINTA EN VENTA SOBRE AMPLIO LOTE DE 1.135 M² EN ESQUINA – GONZÁLEZ CATÁN  INFOR...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Giacomo Leopardi 5800, B1759 González Catán, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "leopardi-5800-gonzalez-catan"
  },
  {
    "id": 9,
    "nombre": "Aguapey 1119 – 20 de Junio",
    "tipo": "Casa Quinta",
    "precio": 135000,
    "ubicacion": "20 de Junio",
    "direccion": "Aguapey 1119, 20 de Junio",
    "superficie": "1.316 m² (114 m² cub.)",
    "estado": "Bueno",
    "habitaciones": 1,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/aguapey-venta/1.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/2.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/3.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/4.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/5.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/6.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/7.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/8.webp",
      "assets/imagenes/20-de-junio/venta/aguapey-venta/9.webp"
    ],
    "video": "",
    "potencial_inversion": "Casa ubicada en 20 de Junio, sobre un terreno de 1.316 m², totalmente alambrado y parquizado. La propiedad ofrece privacidad y conexión con el entorno natural gracias a su amplio espacio exterior y cercado. Cuenta con una superficie cubierta de 114 m², construida con doble pared de ladrillo visto y aberturas de PVC con DVH. El ambiente principal integra cocina, comedor y living, y dispone de una salamandra a leña. Un pasillo distribuidor conecta con un toilette y con la habitación principal en suite, que cuenta con vestidor. En el exterior posee una galería semicubierta que funciona como cochera techada y quincho, brindando un espacio adicional para reuniones. La propiedad tiene orientación norte, un dormitorio, dos baños y una cochera. No cuenta con pileta, seguridad privada ni gimnasio. Tiene 8 años de antigüedad y presenta un buen estado de mantenimiento. La propiedad es apta crédito hipotecario.",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": true,
    "google_maps": "Aguapey 1119, B1786 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "aguapey-1119"
  },
  {
    "id": 8,
    "nombre": "Ceretti_1300",
    "tipo": "Casa Quinta",
    "precio": 230000,
    "ubicacion": "20 de Junio",
    "direccion": "Pablo Ceretti 1350, 20 de Junio",
    "superficie": "3.000 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_1.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_10.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_11.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_12.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_13.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_14.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_15.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_16.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_17.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_18.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_19.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_2.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_20.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_21.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_22.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_23.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_24.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_25.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_26.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_27.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_28.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_29.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_3.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_30.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_31.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_32.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_33.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_34.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_35.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_4.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_5.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_6.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_7.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_8.webp",
      "assets/imagenes/20-de-junio/venta/ceretti_1300-1/ceretti-1300-retocadas-y-marca-de-agua_9.webp"
    ],
    "video": "",
    "potencial_inversion": "# Exclusiva Casa Quinta en Venta: Naturaleza, Amplitud y Confort\n\nPropiedad impecable donde la tranquilidad y el entretenimiento se combinan a la perfección. Emplazada sobre un parque de 3.000 m² con una arboleda añosa que ofrece sombra natural y privacidad absoluta, esta casa quinta de aproximadamente 20 años de antigüedad se presenta en excelente estado de mantenimiento, lista para disfrutar.\n\n## Espacios Interiores\n\nLa vivienda principal destaca por su distribución funcional y su excelente circulación de aire y luz natural. Cuenta con un total de 5 ambientes:\n\n* Tres dormitorios amplios con vistas hacia el parque.\n* Dos baños completos de generosas dimensiones.\n* Ambientes sociales diseñados para el confort familiar diario.\n\n## Área Exterior y Vida Social\n\nPensada para recibir invitados y disfrutar del aire libre durante todo el año:\n\n* **Galería pasante:** amplio espacio semicubierto que rodea la casa y funciona como quincho integrado, generando una continuidad entre el interior y el parque.\n* **Sector de parrilla:** parrilla y asador de grandes dimensiones, ideal para reuniones numerosas.\n* **Piscina:** aproximadamente 12 x 4 metros, con una profundidad de hasta 2,10 metros y cercado de seguridad perimetral.\n* **Sector de piscina:** vestidor y baño externo exclusivo para el área del parque y la piscina.\n\n## Comodidades y Servicios\n\n* Lavadero cubierto de gran tamaño, con espacio e instalaciones para múltiples heladeras y freezers.\n* Garaje cubierto.\n\n## Ficha Técnica\n\n* Superficie total: 3.000 m².\n* Frente: 37,50 m.\n* Largo: 86,80 m.\n* Antigüedad: aproximadamente 20 años.\n* Estado: impecable.\n\n## Condiciones de Venta\n\n* **SE ACEPTA DEPARTAMENTO EN PARTE DE PAGO EN ZONA OESTE O CABA.**\n* **POSIBILIDAD DE FINANCIACIÓN. CONSULTAR CONDICIONES.**\n\nUna propiedad ideal tanto para vivienda permanente como para disfrutar fines de semana y reuniones familiares en un entorno natural.\n\nConsulte para recibir más información o coordinar una visita.\n\n---\n\n**Importante:** El video publicado fue realizado mediante Inteligencia Artificial a partir de fotografías reales de la propiedad. Su finalidad es exclusivamente ilustrativa y representativa, por lo que algunos movimientos, transiciones o efectos visuales pueden no reflejar con exactitud las condiciones reales del inmueble. Se recomienda basar la evaluación de la propiedad en las fotografías publicadas y en la visita presencial.\n\n**IVANA MOLINA & ASOC. BIENES RAÍCES**\n**MAT. 1048 – CDMDLM**",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Pablo Ceretti 1350, B1786bzb 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "ceretti-1300"
  },
  {
    "id": 6,
    "nombre": "Cosquin 1400 Casa Quinta En Ven",
    "tipo": "Casa Quinta",
    "precio": 110000,
    "ubicacion": "20 de Junio",
    "direccion": "Cosquín 1421, 20 de Junio",
    "superficie": "1.610 m²",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-vent-2.webp",
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-vent-3.webp",
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-vent-4.webp",
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-vent-5.webp",
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-vent-6.webp",
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-vent-7.webp",
      "assets/imagenes/20-de-junio/venta/cosquin-1400-casa-quinta-en-ven/cosquin-1400-casa-quinta-en-venta-1.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 110.000  Casa Quinta en Venta – 20 de Junio, La Matanza Ubicación: Cosquín y Manuel Cast...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Venta",
    "apto_credito": false,
    "google_maps": "Cosquin 1421, B1786big 20 De Junio, Provincia De Buenos Aires, Argentina",
    "slug": "cosquin-1400-venta"
  },
  {
    "id": 5,
    "nombre": "Casa Quinta En Alquiler Permanente Cosquin 194",
    "tipo": "Casa Quinta",
    "precio": 1500,
    "ubicacion": "20 de Junio",
    "direccion": "Cosquín 194, 20 de Junio",
    "superficie": "1.500 m²",
    "estado": "Alquilada",
    "alquilada": true,
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/1.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/10.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/11.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/12.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/13.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/14.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/15.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/16.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/17.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/18.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/19.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/2.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/20.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/21.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/22.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/3.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/4.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/5.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/6.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/7.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/8.webp",
      "assets/imagenes/20-de-junio/venta/casa-quinta-en-alquiler-permanente-cosquin-194/9.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: USD 1.500  Exclusiva Casa Quinta de estilo campo colonial en Alquiler Permanente, desarrolla...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión"
    ],
    "moneda": "USD",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Cosquin 194, B1786 20 De Junio, La Matanza, Provincia De Buenos Aires, Argentina",
    "slug": "casa-quinta-cosquin-194-alquiler"
  },
  {
    "id": 4,
    "nombre": "Depto Canning",
    "tipo": "Departamento",
    "precio": 0,
    "ubicacion": "20 de Junio",
    "direccion": "Av. Mariano Castex 1277, Canning",
    "superficie": "Consultar",
    "estado": "Bueno",
    "habitaciones": 3,
    "banos": 2,
    "imagenes": [
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/1.webp",
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/2.webp",
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/3.webp",
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/4.webp",
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/5.webp",
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/6.webp",
      "assets/imagenes/20-de-junio/alquiler/depto-canning-1/7.webp"
    ],
    "video": "",
    "potencial_inversion": "Excelente oportunidad en 20 de Junio. Precio: Consultar Precio  Alquiler | Departamento 2 Ambientes Amoblado en Canning Center Viví con el...",
    "renta_estimada": "Consultar",
    "destinos": [
      "Vivienda",
      "Inversión",
      "Alquiler"
    ],
    "moneda": "USD",
    "operacion": "Alquiler",
    "apto_credito": false,
    "google_maps": "Canning Center, Av. Mariano Castex 1277, B1804 Canning, Provincia De Buenos Aires, Argentina",
    "slug": "depto-canning"
  }
];

const DEFAULT_CLIENTES = [
  {
    "id": 1,
    "nombre": "Carlos Mendoza",
    "presupuesto_max": 100000,
    "objetivo": "Casa quinta",
    "tipo_interes": "Casa Quinta",
    "fecha_registro": "2026-08-01",
    "observaciones": "Busca amplio parque y tranquilidad para fin de semana."
  }
];

let currentGeneratedRoadmap = null;

const state = {
  propiedades: [],
  clientes: [],
  activeRoadmap: null,
  activeTab: 'dashboard',
  modalActivePropId: null,
  modalActiveImgIdx: 0
};

let isDrawing = false;
let canvasCtx = null;

document.addEventListener('DOMContentLoaded', async () => {
  initDateFields();
  initCanvas();
  initTabNavigation();
  initEventListeners();

  await loadInitialData();
  renderDashboard();
});

async function loadInitialData() {
  try {
    const resProp = await fetch('data/propiedades.json?v=' + Date.now()).then(r => {
      if (!r.ok) throw new Error('Network error');
      return r.json();
    }).catch(() => null);

    state.propiedades = (resProp && resProp.length > 0) ? resProp : DEFAULT_PROPIEDADES;
    state.clientes = DEFAULT_CLIENTES;
  } catch (err) {
    state.propiedades = DEFAULT_PROPIEDADES;
    state.clientes = DEFAULT_CLIENTES;
  }

  updateDashboardStats();
}

function updateDashboardStats() {
  const statEl = document.getElementById('statTotalProps');
  if (statEl) statEl.textContent = state.propiedades.length;
}

function initTabNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');
      switchTab(tabName);
    });
  });

  document.getElementById('btnStartGenerator')?.addEventListener('click', () => {
    switchTab('generator');
  });

  document.getElementById('brandLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('dashboard');
  });
}

function switchTab(tabName) {
  state.activeTab = tabName;

  document.querySelectorAll('.nav-tab').forEach(tab => {
    if (tab.getAttribute('data-tab') === tabName) {
      tab.classList.add('active');
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      tab.classList.remove('active');
    }
  });

  document.querySelectorAll('.tab-view').forEach(view => {
    if (view.id === `view-${tabName}`) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDashboard() {
  renderPropertiesGrid(state.propiedades);

  const filterOperacion = document.getElementById('filterOperacion');
  const filterTipo = document.getElementById('filterTipo');
  const filterEstado = document.getElementById('filterEstado');
  const filterAptoCredito = document.getElementById('filterAptoCredito');

  const applyFilters = () => {
    const operacionVal = filterOperacion ? filterOperacion.value : 'todos';
    const tipoVal = filterTipo ? filterTipo.value : 'todos';
    const estadoVal = filterEstado ? filterEstado.value : 'todos';
    const aptoCreditoVal = filterAptoCredito ? filterAptoCredito.value : 'todos';

    const filtered = state.propiedades.filter(p => {
      const matchOperacion = (operacionVal === 'todos' || p.operacion === operacionVal);
      const matchTipo = (tipoVal === 'todos' || p.tipo === tipoVal);
      const matchEstado = (estadoVal === 'todos' || p.estado === estadoVal);
      const matchAptoCredito = (aptoCreditoVal === 'todos' || (aptoCreditoVal === 'si' && p.apto_credito));
      return matchOperacion && matchTipo && matchEstado && matchAptoCredito;
    });

    renderPropertiesGrid(filtered);
  };

  filterOperacion?.addEventListener('change', applyFilters);
  filterTipo?.addEventListener('change', applyFilters);
  filterEstado?.addEventListener('change', applyFilters);
  filterAptoCredito?.addEventListener('change', applyFilters);
}

function renderPropertiesGrid(list) {
  const container = document.getElementById('dashboardPropertiesGrid');
  if (!container) return;

  if (!list || list.length === 0) {
    container.innerHTML = `
      <div class="glass-panel" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
        <p style="color: var(--text-secondary);">No se encontraron propiedades que coincidan con los filtros seleccionados.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(p => createPropertyCardHTML(p)).join('');
}

const PROPERTY_SLUG_MAP = {
  1: 'casa-quinta-ejercito-de-los-andes-venta',
  4: 'depto-canning',
  5: 'casa-quinta-cosquin-194-alquiler',
  6: 'cosquin-1400-venta',
  8: 'ceretti-1300',
  9: 'aguapey-1119',
  11: 'leopardi-5800-gonzalez-catan',
  12: 'juan-pio-gana-4400',
  14: 'gibraltar-1-pontevedra',
  15: 'gibraltar-2-pontevedra',
  16: 'girardot-1345',
  19: 'quinta-el-maestro',
  20: 'cosquin-1120',
  22: 'urien-casa-quinta',
  25: 'departamento-independiente-la-rosalia',
  26: 'terreno-alejo-castex',
  27: 'terreno-pablo-ceretti',
  28: 'cassafousth-terreno',
  30: 'la-camella-alquiler',
  31: 'lote-1915m-manuel-antonio-castro',
  32: 'depto-av-rivadavia-14600',
  34: 'depto-rio-de-janeiro-pontevedra',
  35: 'rio-de-janeiro-venta-todo',
  36: 'terreno-rio-de-janeiro',
  37: 'carlos-cassafouth-541',
  38: 'galpon-comercial-balladares-pontevedra',
  39: 'terreno-camilo-torres-y-manuel-rico',
  40: 'manuel-castro-775',
  41: 'casa-quinta-ruben-durero-marcos-paz',
  42: 'terreno-urien-2695m-20-de-junio',
  43: 'casa-quinta-manuel-antonio-castro-alquiler-temporario',
  44: 'casa-quinta-33-orientales-2165',
  45: 'casa-sanabria-3784-gonzalez-catan',
  46: 'terreno-casa-a-terminar-juana-azurduy-canuelas',
  47: 'casa-lucas-paez-20-de-junio',
  48: 'casa-del-por-venir-4354-pontevedra',
  49: 'casa-quinta-california-5900-venta',
  50: 'casa-de-campo-gorostiaga-20-de-junio-alquiler',
  51: 'depto-2-ambientes-amoblado-canning-center-alquiler',
  52: 'local-comercial-av-otero-2294-pontevedra-alquiler',
  53: 'local-comercial-de-los-franceses-4391-pontevedra-alquiler',
  54: 'casa-esquina-de-los-espanoles-y-tacuari-pontevedra-venta',
  55: 'casa-de-la-amistad-pontevedra-alquiler',
  56: 'terreno-de-valparaiso-pontevedra-venta',
  57: 'casa-quinta-cevallos-1374-20-de-junio-venta'
};

function getPropertySlug(p) {
  if (p.slug) return p.slug;
  if (p.id && PROPERTY_SLUG_MAP[p.id]) return PROPERTY_SLUG_MAP[p.id];
  return (p.nombre || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createPropertyCardHTML(p) {
  const isReservada = p.estado === 'Reservada' || p.reservada;
  const isAlquilada = p.estado === 'Alquilada' || p.alquilada || p.id === 5;
  const statusClass = isAlquilada ? 'status-alquilada' :
                      isReservada ? 'status-reservada' :
                      (p.estado === 'Bueno' || p.estado === 'Excelente') ? 'status-lista' :
                      p.estado === 'A reciclar' ? 'status-reciclar' : 'status-refaccionar';
  const statusLabel = isAlquilada ? 'Alquilada' : isReservada ? 'Reservada' : p.estado;
  
  const mainImage = (p.imagenes && p.imagenes.length > 0) ? p.imagenes[0] : '';
  const hasVideo = Boolean(p.video);
  const slug = getPropertySlug(p);

  return `
    <div class="property-card">
      <div class="card-image-wrap" onclick="openPropertyModal(${p.id})" style="cursor: pointer; position: relative; overflow: hidden;">
        ${mainImage ? `
          <img src="${encodeURI(mainImage)}" alt="${p.nombre}" class="card-image" >
        ` : `
          <div class="card-image-placeholder">
            <span>🏡</span>
            <span>${p.nombre}</span>
          </div>
        `}
        ${isAlquilada ? `<div class="ribbon-alquilada">Alquilada</div>` : isReservada ? `<div class="ribbon-reservada">Reservada</div>` : ''}
        <span class="card-badge-status ${statusClass}">${statusLabel}</span>
        ${p.operacion ? `<span class="card-badge-operacion ${p.operacion.toLowerCase() === 'venta' ? 'op-venta' : 'op-alquiler'}">${p.operacion}</span>` : ''}
        ${p.apto_credito ? `<span class="card-badge-credito">🏦 Apto Crédito</span>` : ''}
        ${hasVideo ? `<span class="badge-video" style="top: ${p.apto_credito ? '4.85rem' : '2.5rem'};">🎬 Video</span>` : ''}
        <div class="card-price-tag">${p.precio > 0 ? (p.moneda || 'USD') + ' ' + p.precio.toLocaleString() : 'Consultar'}</div>
      </div>

      <div class="card-body">
        <div class="card-type"><strong>${p.operacion || "Venta"}</strong> • ${p.tipo} • ${p.ubicacion || 'Sin ubicación'}</div>
        <h3 class="card-title">${p.nombre}</h3>

        <div class="card-features">
          <div class="feature-item">📐 ${p.superficie}</div>
          ${p.habitaciones ? `<div class="feature-item">🛏️ ${p.habitaciones} hab</div>` : ''}
          ${p.banos ? `<div class="feature-item">🚿 ${p.banos} baños</div>` : ''}
          ${p.apto_credito ? `<div class="feature-item" style="color: #facc15;">🏦 Apto Crédito</div>` : ''}
        </div>

        <div class="card-potential">
          <strong>Potencial:</strong> ${p.potencial_inversion}
        </div>

        <div class="card-destinos">
          ${p.destinos.map(d => `<span class="tag-destino">${d}</span>`).join('')}
        </div>

        <div class="card-buttons-container">
          <div class="card-buttons-row">
            <button class="btn btn-secondary btn-sm" onclick="openPropertyModal(${p.id})">
              Ver Galería
            </button>
            ${p.operacion === 'Alquiler' ? `
            <a href="requisitos/${slug}.html" target="_blank" rel="noopener" class="btn btn-requisitos btn-sm" title="Ver requisitos para ${escapeJS(p.nombre)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
              <span>Ver requisitos</span>
            </a>` : ''}
          </div>
          <button class="btn btn-primary btn-sm btn-full" onclick="prepareVisitSheetForProperty('${escapeJS(p.nombre)}', '${escapeJS(p.direccion)}')">
            Ficha Visita
          </button>
        </div>
      </div>
    </div>
  `;
}

function escapeJS(str) {
  return str.replace(/'/g, "\'").replace(/"/g, '\"');
}

function initEventListeners() {
  const roadmapForm = document.getElementById('roadmapForm');
  if (roadmapForm) {
    roadmapForm.addEventListener('submit', (e) => {
      e.preventDefault();
      generateRoadmap();
    });
  }

  // Visibilidad condicional de Apto Crédito Hipotecario:
  // Visible cuando se elige Comprar/Venta y tipo Terreno/Lote, Quinta o Casa (o todas)
  const clientOpEl = document.getElementById('clientOperation');
  const clientPropTypeEl = document.getElementById('clientPropertyType');
  const groupAptoCredito = document.getElementById('groupAptoCredito');

  function updateAptoCreditoVisibility() {
    if (!groupAptoCredito || !clientOpEl || !clientPropTypeEl) return;
    const op = clientOpEl.value;
    const tipo = clientPropTypeEl.value;
    const isEligibleType = ['Casa Quinta', 'Lote', 'todas'].includes(tipo);
    if (op === 'Venta' && isEligibleType) {
      groupAptoCredito.style.display = 'block';
    } else {
      groupAptoCredito.style.display = 'none';
      const aptoSelect = document.getElementById('clientAptoCredito');
      if (aptoSelect) aptoSelect.value = 'indistinto';
    }
  }

  clientOpEl?.addEventListener('change', updateAptoCreditoVisibility);
  clientPropTypeEl?.addEventListener('change', updateAptoCreditoVisibility);
  updateAptoCreditoVisibility();

  document.getElementById('btnCloseModal')?.addEventListener('click', closeModal);
  document.getElementById('propertyModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'propertyModal') closeModal();
  });
}

function generateRoadmap() {
  const clientNameEl = document.getElementById('clientName');
  const clientBudgetEl = document.getElementById('clientBudget');
  const clientBudgetCurrencyEl = document.getElementById('clientBudgetCurrency');
  const clientOperationEl = document.getElementById('clientOperation');
  const clientLocationEl = document.getElementById('clientLocation');
  const clientPropertyTypeEl = document.getElementById('clientPropertyType');
  const clientAptoCreditoEl = document.getElementById('clientAptoCredito');
  const clientNotesEl = document.getElementById('clientNotes');

  const clientName = clientNameEl ? clientNameEl.value.trim() : '';
  const rawBudgetValue = clientBudgetEl ? clientBudgetEl.value.trim() : '';
  // Remover centavos si existen (ej. ",50" o ".00" al final)
  let cleanBudgetStr = rawBudgetValue.replace(/[,.]\d{1,2}$/, '');
  // Remover todos los caracteres no numéricos restantes (puntos, comas, espacios)
  cleanBudgetStr = cleanBudgetStr.replace(/\D/g, '');
  
  const rawBudget = cleanBudgetStr ? parseFloat(cleanBudgetStr) : NaN;
  const clientBudget = isNaN(rawBudget) ? 0 : rawBudget;
  const clientBudgetCurrency = clientBudgetCurrencyEl ? clientBudgetCurrencyEl.value : 'USD';
  const clientOperation = clientOperationEl ? clientOperationEl.value : '';
  const clientLocation = clientLocationEl ? clientLocationEl.value.trim() : '';
  const clientPropertyType = clientPropertyTypeEl ? clientPropertyTypeEl.value : 'todas';
  const clientAptoCredito = clientAptoCreditoEl ? clientAptoCreditoEl.value : 'indistinto';
  const clientNotes = clientNotesEl ? clientNotesEl.value.trim() : '';

  let matchingProperties = state.propiedades.filter(p => {
    // 1. Budget filter (only if user provided a budget > 0)
    if (clientBudget > 0) {
      const propertyPriceUSD = p.moneda === 'ARS' ? p.precio / 1000 : p.precio;
      const budgetUSD = clientBudgetCurrency === 'ARS' ? clientBudget / 1000 : clientBudget;
      if (propertyPriceUSD > budgetUSD) return false;
    }

    // 2. Operation filter (Venta / Alquiler)
    if (clientOperation) {
      if (p.operacion && p.operacion.toLowerCase() !== clientOperation.toLowerCase()) {
         return false;
      }
    }

    // 3. Apto Crédito Hipotecario filter (si se selecciona "si", la propiedad DEBE ser apta a crédito)
    if (clientAptoCredito === 'si') {
      if (!p.apto_credito) {
        return false;
      }
    }

    // 4. Property type filter
    if (clientPropertyType && clientPropertyType !== 'todas') {
      if (p.tipo !== clientPropertyType) {
        return false;
      }
    }

    // 5. Location filter
    if (clientLocation && clientLocation !== 'todas') {
       const locLower = clientLocation.toLowerCase();
       const pLoc = (p.ubicacion || p.direccion || '').toLowerCase();
       if (pLoc && !pLoc.includes(locLower)) {
          return false;
       }
    }

    return true;
  });

  const roadmapId = `HR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const todayStr = new Date().toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' });

  // Update current generated roadmap
  currentGeneratedRoadmap = {
    id: roadmapId,
    cliente: clientName || 'Cliente Estimado',
    fecha: todayStr,
    presupuesto: clientBudget,
    monedaPresupuesto: clientBudgetCurrency,
    operacion: clientOperation,
    localidad: clientLocation,
    tipo: clientPropertyType,
    aptoCredito: clientAptoCredito,
    observaciones: clientNotes,
    propiedades: matchingProperties
  };

  state.activeRoadmap = currentGeneratedRoadmap;
  renderRoadmapView(currentGeneratedRoadmap);
  switchTab('roadmap');
}

function renderRoadmapView(roadmap) {
  const container = document.getElementById('roadmapContent');
  if (!container) return;

  if (!roadmap || !roadmap.propiedades || roadmap.propiedades.length === 0) {
    container.innerHTML = `
      <div class="glass-panel" style="text-align: center; padding: 4rem 2rem;">
        <h3 style="font-size: 1.4rem; font-weight: 700;">No se encontraron propiedades</h3>
        <p style="color: var(--text-secondary); margin-top: 1rem; margin-bottom: 2rem;">No hay inmuebles disponibles actualmente para esa localidad, operación o tipo de inmueble.</p>
        <button class="btn btn-primary" onclick="switchTab('generator')" style="margin-top: 1rem;">Intentar otra búsqueda</button>
      </div>
    `;
    return;
  }

  // 1. Web Property Cards (Pantalla)
  const webPropsHTML = roadmap.propiedades.length > 0 ? roadmap.propiedades.map(p => {
    const isAlquilada = p.estado === 'Alquilada' || p.alquilada || p.id === 5;
    const statusClass = isAlquilada ? 'status-alquilada' :
                        p.estado === 'Bueno' ? 'status-lista' :
                        p.estado === 'A reciclar' ? 'status-reciclar' : 'status-refaccionar';
    const statusLabel = isAlquilada ? 'Alquilada' : p.estado;
    const mainImage = (p.imagenes && p.imagenes.length > 0) ? p.imagenes[0] : '';
    const hasVideo = Boolean(p.video);

    return `
      <div class="roadmap-property-card" style="position: relative;">
      <button class="btn-delete-prop" onclick="removePropertyFromRoadmap(${p.id})" title="Quitar propiedad de la hoja de ruta">✕</button>
        <div class="roadmap-card-img-container" onclick="openPropertyModal(${p.id})" style="cursor: pointer;">
          ${mainImage ? `
            <img src="${encodeURI(mainImage)}" alt="${p.nombre}" class="roadmap-card-img" >
          ` : `
            <div class="card-image-placeholder">
              <span>🏡</span>
              <span>${p.nombre}</span>
            </div>
          `}
          ${isAlquilada ? `<div class="ribbon-alquilada">Alquilada</div>` : ''}
          <span class="card-badge-status ${statusClass}" style="position: absolute; top: 1rem; left: 1rem;">${statusLabel}</span>
          <span class="card-badge-operacion ${p.operacion.toLowerCase() === 'venta' ? 'op-venta' : 'op-alquiler'}">${p.operacion}</span>
          ${p.apto_credito ? `<span class="card-badge-credito" style="position: absolute; top: 3.2rem; left: 1rem;">🏦 Apto Crédito</span>` : ''}
          ${hasVideo ? `<span class="badge-video" style="position: absolute; top: 1rem; right: 1rem;">🎬 Video</span>` : ''}
        </div>

        <div class="roadmap-card-content">
          <div>
            <div class="roadmap-card-header">
              <div>
                <div class="card-type"><strong>${p.operacion || "Venta"}</strong> • ${p.tipo} • ${p.ubicacion || 'Sin ubicación'}</div>
                <h3 class="card-title" style="font-size: 1.4rem;">${p.nombre}</h3>
                <div class="card-location" style="margin-top: 0.35rem; color: #a1a1aa; font-size: 0.92rem; font-weight: 500;">
                  📍 Ubicación: <strong style="color: #ffffff;">${p.direccion}</strong>
                </div>
              </div>
              <div class="roadmap-price">${p.precio > 0 ? (p.moneda || 'USD') + ' ' + p.precio.toLocaleString() : 'Consultar'}</div>
            </div>

            <div class="card-features" style="margin: 0.85rem 0;">
              <div class="feature-item">📐 ${p.superficie}</div>
              ${p.habitaciones ? `<div class="feature-item">🛏️ ${p.habitaciones} dorms</div>` : ''}
              ${p.banos ? `<div class="feature-item">🚿 ${p.banos} baños</div>` : ''}
              ${p.apto_credito ? `<div class="feature-item" style="color: #facc15;">🏦 Apto Crédito</div>` : ''}
            </div>

            <!-- 💡 ¿Por qué te conviene esta opción? (Checks de conveniencia) -->
            <div style="margin: 0.9rem 0;">
              <h4 style="font-size: 0.82rem; text-transform: uppercase; color: var(--text-secondary); letter-spacing: 0.05em; margin-bottom: 0.4rem;">💡 ¿Por qué te conviene esta opción?</h4>
              <div class="why-buy-list">
                ${p.apto_credito ? `
                  <div class="why-buy-item">
                    <span>✓</span> <strong>Apto Crédito Hipotecario:</strong> Apto para financiamiento bancario con escritura y documentación al día.
                  </div>
                ` : ''}
                <div class="why-buy-item">
                  <span>✓</span> Revalorización de zona estimada: <strong>+25% a 3 años en 20 de Junio</strong>
                </div>
                <div class="why-buy-item">
                  <span>✓</span> Entorno residencial tranquilo con excelente proyección de desarrollo
                </div>
                <div class="why-buy-item">
                  <span>✓</span> Alta demanda comprobada en ${p.destinos ? p.destinos.join(', ') : 'Inversión'}
                </div>
              </div>
            </div>

            ${hasVideo ? `
              <div style="margin: 1rem 0;">
                <div style="font-size: 0.8rem; font-weight: 700; color: #ffffff; margin-bottom: 0.4rem;">🎬 Video Recorrido de la Propiedad</div>
                <video controls preload="metadata" style="width: 100%; max-height: 240px; border-radius: var(--radius-md); background: #000;">
                  <source src="${encodeURI(p.video)}" type="video/mp4">
                  Tu navegador no soporta reproducción de video.
                </video>
              </div>
            ` : ''}

            <div class="info-block">
              <h4>Potencial de Inversión</h4>
              <p>${p.potencial_inversion}</p>
            </div>

            ${p.renta_estimada ? `
              <div class="info-block" style="border-left-color: #10b981;">
                <h4 style="color: #34d399;">Rentabilidad Estimada</h4>
                <p>${p.renta_estimada}</p>
              </div>
            ` : ''}

            <div class="card-destinos" style="margin-top: 0.75rem;">
              <strong style="font-size: 0.78rem; color: var(--text-secondary); width: 100%; margin-bottom: 0.2rem;">Destinos Recomendados:</strong>
              ${p.destinos.map(d => `<span class="tag-destino">${d}</span>`).join('')}
            </div>
          </div>

          <!-- Action Buttons inside Roadmap Card -->
          <div class="roadmap-card-actions">
            <button class="btn btn-map-route btn-sm" onclick="openGoogleMapsRoute(${p.id})" title="Abrir Google Maps con la ruta desde tu ubicación actual hasta esta propiedad">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
              </svg>
              <span>Cómo llegar</span>
            </button>
            <button class="btn btn-secondary btn-sm" onclick="openPropertyModal(${p.id})">
              Ver Galería
            </button>
            ${p.operacion === 'Alquiler' ? `
            <a href="requisitos/${getPropertySlug(p)}.html" target="_blank" rel="noopener" class="btn btn-requisitos btn-sm" title="Ver requisitos para ${escapeJS(p.nombre)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
              <span>Ver requisitos</span>
            </a>` : ''}
            <button class="btn btn-primary btn-sm" onclick="prepareVisitSheetForProperty('${escapeJS(p.nombre)}', '${escapeJS(p.direccion)}', '${escapeJS(roadmap.cliente)}')">
              Crear Ficha de Visita
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('') : `
    <div class="glass-panel" style="text-align: center; padding: 3rem;">
      <p style="color: var(--text-secondary);">No encontramos propiedades dentro del presupuesto o criterios especificados. Te sugerimos probar ajustando los filtros en el generador.</p>
    </div>
  `;

  // 2. PDF ONLY Layout HTML (Activo durante la impresión de PDF)
  const pdfPropsHTML = roadmap.propiedades.length > 0 ? roadmap.propiedades.map(p => {
    const mainImage = (p.imagenes && p.imagenes.length > 0) ? p.imagenes[0] : '';
    return `
      <div class="pdf-property-item">
        ${mainImage ? `
          <div class="pdf-property-frame">
            <img src="${encodeURI(mainImage)}" alt="${p.nombre}" class="pdf-property-img" >
          </div>
        ` : ''}

        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
          <div>
            <div class="pdf-property-title">${p.nombre}</div>
            <div style="font-size: 0.85rem; color: #4b5563;">📍 ${p.direccion} (${p.tipo} • ${p.ubicacion || 'Sin ubicación'}${p.apto_credito ? ' • 🏦 Apto Crédito Hipotecario' : ''})</div>
          </div>
          <div class="pdf-property-price">${p.precio > 0 ? (p.moneda || 'USD') + ' ' + p.precio.toLocaleString() : 'Consultar'}</div>
        </div>

        <table class="pdf-table">
          <thead>
            <tr>
              <th>Superficie</th>
              <th>Dormitorios / Ambientes</th>
              <th>Baños</th>
              <th>Estado Inmueble</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${p.superficie}</td>
              <td>${p.habitaciones ? p.habitaciones + ' dorms' : 'N/A'}</td>
              <td>${p.banos ? p.banos + ' baños' : 'N/A'}</td>
              <td><strong>${p.estado}</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="why-buy-list">
          <strong style="font-size: 0.82rem; text-transform: uppercase; color: #374151; display: block; margin-bottom: 0.4rem;">💡 Aspectos Clave de Conveniencia:</strong>
          ${p.apto_credito ? '<div class="why-buy-item"><span>✓</span> <strong>Apto Crédito Bancario:</strong> Documentación e informe dominial en regla.</div>' : ''}
          <div class="why-buy-item"><span>✓</span> Revalorización de zona estimada: <strong>+25% a 3 años en ${p.ubicacion || 'la zona'}</strong></div>
          <div class="why-buy-item"><span>✓</span> Entorno residencial tranquilo con excelente proyección de desarrollo</div>
          <div class="why-buy-item"><span>✓</span> Alta demanda comprobada en ${p.destinos ? p.destinos.join(', ') : 'Inversión'}</div>
        </div>

        <table class="pdf-table" style="margin-top: 0.85rem;">
          <thead>
            <tr>
              <th>Potencial de Inversión</th>
              ${p.renta_estimada ? '<th>Rentabilidad Estimada</th>' : ''}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${p.potencial_inversion}</td>
              ${p.renta_estimada ? `<td><strong>${p.renta_estimada}</strong></td>` : ''}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }).join('') : '';

  container.innerHTML = `
    <!-- Web UI Header Banner (Screen Only) -->
    <div class="roadmap-header-banner no-print">
      <div class="roadmap-header-info">
        <div class="roadmap-badge-id">HOJA DE RUTA #${roadmap.id}</div>
        <h2 class="roadmap-client-title">Tu Recorrido ${roadmap.localidad && roadmap.localidad !== 'todas' ? 'en ' + roadmap.localidad : 'Inmobiliario'}</h2>
        <div class="roadmap-client-name">Propuesta para: <strong>${roadmap.cliente}</strong></div>

        <div class="client-meta-grid">
          <div class="meta-box">
            <span class="meta-label">Fecha</span>
            <span class="meta-val">${roadmap.fecha}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Presupuesto Máx.</span>
            <span class="meta-val">${roadmap.monedaPresupuesto} ${roadmap.presupuesto.toLocaleString()}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Operación</span>
            <span class="meta-val">${roadmap.operacion || 'Venta'}</span>
          </div>
          ${roadmap.aptoCredito === 'si' ? `
            <div class="meta-box">
              <span class="meta-label">Crédito</span>
              <span class="meta-val" style="color: #facc15;">🏦 Apto Hipotecario</span>
            </div>
          ` : `
            <div class="meta-box">
              <span class="meta-label">Sugerencias</span>
              <span class="meta-val">${roadmap.propiedades.length} ${roadmap.propiedades.length === 1 ? 'Propiedad' : 'Propiedades'}</span>
            </div>
          `}
        </div>
      </div>

      <div class="roadmap-actions-row no-print">
        <button class="btn btn-outline roadmap-action-btn" onclick="generateMultipleVisitSheet()" style="background: rgba(52, 152, 219, 0.1); border-color: #3498db; color: #3498db;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          Generar Ficha de Visita
        </button>
        <button class="btn btn-primary roadmap-action-btn" onclick="printRoadmapPDF()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          <span>Descargar Hoja de Ruta</span>
        </button>
        
        <button class="btn btn-whatsapp roadmap-action-btn" onclick="shareViaWhatsApp('roadmap', this)">
          ${WPP_ICON_SVG}
          <span>Compartir por WhatsApp</span>
        </button>
      </div>
    </div>

    <!-- Web Property List (Screen Only) -->
    <div class="roadmap-property-list no-print">
      <div class="section-title-with-arrow">
        <h3>Recorrido Sugerido</h3>
        <div class="animated-down-arrow" title="Ver propiedades">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>
      </div>
      ${webPropsHTML}
    </div>

    <!-- PDF ONLY Container (Visible únicamente en impresión) -->
    <div class="pdf-only">
      <div class="pdf-header-banner">
        <div class="pdf-header-left">
          <img src="assets/logo-favicon-.png" alt="Logo" class="pdf-logo">
          <div class="pdf-brand-text">
            <h2>IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
            <p>HOJA DE RUTA DE INVERSIÓN INMOBILIARIA</p>
          </div>
        </div>
        <div class="pdf-header-right">
          <span class="pdf-doc-badge">HOJA DE RUTA #${roadmap.id}</span>
        </div>
      </div>

      <table class="pdf-table">
        <thead>
          <tr>
            <th>Cliente Comprador / Inversor</th>
            <th>Fecha Emisión</th>
            <th>Presupuesto Máximo</th>
            <th>Objetivo de Búsqueda</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>${roadmap.cliente}</strong></td>
            <td>${roadmap.fecha}</td>
            <td>${roadmap.monedaPresupuesto} ${roadmap.presupuesto.toLocaleString()}</td>
            <td>${roadmap.objetivo}</td>
          </tr>
        </tbody>
      </table>

      ${pdfPropsHTML}
    </div>
  `;
}


function initDateFields() {
  const visitDate = document.getElementById('visitDate');
  if (visitDate) {
    const today = new Date().toISOString().split('T')[0];
    visitDate.value = today;
  }

  const visitTime = document.getElementById('visitTime');
  if (visitTime) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    visitTime.value = timeStr;
  }
}

function prepareVisitSheetForProperty(propName, propAddress, clientName = '') {
  document.getElementById('visitProperty').value = propName;
  document.getElementById('visitAddress').value = propAddress;
  if (clientName) {
    document.getElementById('visitClientName').value = clientName;
    document.getElementById('visitSignClarification').value = clientName;
  }

  switchTab('visit-sheet');
}

function initCanvas() {
  const canvas = document.getElementById('signatureCanvas');
  if (!canvas) return;

  canvasCtx = canvas.getContext('2d');
  
  canvasCtx.strokeStyle = '#000000';
  canvasCtx.lineWidth = 2.5;
  canvasCtx.lineCap = 'round';
  canvasCtx.lineJoin = 'round';

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const startDrawing = (e) => {
    isDrawing = true;
    const pos = getPos(e);
    canvasCtx.beginPath();
    canvasCtx.moveTo(pos.x, pos.y);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    canvasCtx.lineTo(pos.x, pos.y);
    canvasCtx.stroke();
  };

  const stopDrawing = () => {
    isDrawing = false;
  };

  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseleave', stopDrawing);

  canvas.addEventListener('touchstart', startDrawing);
  canvas.addEventListener('touchmove', draw);
  canvas.addEventListener('touchend', stopDrawing);

  document.getElementById('btnClearSignature')?.addEventListener('click', clearSignatureCanvas);

  document.getElementById('btnPrintVisitSheet')?.addEventListener('click', printVisitSheetPDF);
}

function clearSignatureCanvas() {
  const canvas = document.getElementById('signatureCanvas');
  if (canvas && canvasCtx) {
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function openPropertyModal(id) {
  const prop = state.propiedades.find(p => p.id === id);
  if (!prop) return;

  state.modalActivePropId = id;
  state.modalActiveImgIdx = 0;

  renderPropertyModalContent(prop);

  const modal = document.getElementById('propertyModal');
  if (modal) modal.classList.add('active');
}

function renderPropertyModalContent(prop) {
  const modalBody = document.getElementById('modalBody');
  if (!modalBody) return;

  const isReservada = prop.estado === 'Reservada' || prop.reservada;
  const isAlquilada = prop.estado === 'Alquilada' || prop.alquilada || prop.id === 5;
  const statusClass = isAlquilada ? 'status-alquilada' :
                      isReservada ? 'status-reservada' :
                      (prop.estado === 'Bueno' || prop.estado === 'Excelente') ? 'status-lista' :
                      prop.estado === 'A reciclar' ? 'status-reciclar' : 'status-refaccionar';
  const statusLabel = isAlquilada ? 'Alquilada' : isReservada ? 'Reservada' : prop.estado;
  const hasVideo = Boolean(prop.video);
  const totalImgs = prop.imagenes ? prop.imagenes.length : 0;
  const currentImg = (totalImgs > 0) ? prop.imagenes[state.modalActiveImgIdx] : '';

  const thumbsHTML = totalImgs > 0 ? `
    <div class="thumbs-strip">
      ${prop.imagenes.map((img, idx) => `
        <img src="${encodeURI(img)}" alt="Foto ${idx + 1}" class="thumb-item ${idx === state.modalActiveImgIdx ? 'active' : ''}" onclick="setModalGalleryIndex(${idx})">
      `).join('')}
    </div>
  ` : '';

  modalBody.innerHTML = `
    <div style="margin-bottom: 1rem;">
      <span class="card-badge-status ${statusClass}">${statusLabel}</span>
      ${prop.apto_credito ? `<span class="card-badge-credito" style="position: static; display: inline-flex; margin-left: 0.4rem; vertical-align: middle;">🏦 Apto Crédito Hipotecario</span>` : ''}
      ${hasVideo ? `<span class="badge-video" style="margin-left: 0.4rem;">🎬 Video Incluido</span>` : ''}
      <h2 style="font-size: 1.5rem; font-weight: 800; color: #fff; margin-top: 0.4rem;">${prop.nombre}</h2>
      <p style="color: var(--text-secondary); font-size: 0.88rem;">📍 ${prop.direccion}${prop.ubicacion ? ` • ${prop.ubicacion}` : ''}</p>
    </div>

    <!-- Gallery Viewer Slider with Arrows and Counter -->
    <div class="gallery-viewer">
      ${totalImgs > 1 ? `
        <button class="gallery-btn gallery-btn-prev" onclick="navigateModalGallery(-1)">&lsaquo;</button>
        <button class="gallery-btn gallery-btn-next" onclick="navigateModalGallery(1)">&rsaquo;</button>
      ` : ''}

      ${currentImg ? `
        <img id="galleryMainImg" src="${encodeURI(currentImg)}" alt="${prop.nombre}" class="gallery-main-img" >
      ` : `
        <div class="card-image-placeholder">
          <span>🏡</span>
          <span>${prop.nombre}</span>
        </div>
      `}

      <div class="gallery-counter-badge" id="galleryCounter">
        📷 Foto ${state.modalActiveImgIdx + 1} de ${totalImgs}
      </div>
    </div>

    <!-- Thumbnails Horizontal Scroll displaying ALL images -->
    ${thumbsHTML}

    <!-- Video Player (if available) -->
    ${hasVideo ? `
      <div style="margin: 1.25rem 0; background: rgba(0,0,0,0.5); padding: 0.85rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
        <div style="font-size: 0.82rem; font-weight: 700; color: #ffffff; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>🎬</span> Video Recorrido de la Propiedad
        </div>
        <video controls preload="metadata" style="width: 100%; max-height: 320px; border-radius: var(--radius-sm); background: #000;">
          <source src="${encodeURI(prop.video)}" type="video/mp4">
          Tu navegador no soporta el reproductor de video.
        </video>
      </div>
    ` : ''}

    <div style="display: grid; grid-template-columns: repeat(${prop.apto_credito ? '4' : '3'}, 1fr); gap: 0.75rem; margin: 1.25rem 0; background: rgba(255,255,255,0.03); padding: 0.85rem; border-radius: var(--radius-md);">
      <div>
        <span style="font-size: 0.72rem; color: var(--text-secondary);">Precio</span>
        <div style="font-size: 1.15rem; font-weight: 800; color: #ffffff;">${prop.precio > 0 ? (prop.moneda || 'USD') + ' ' + prop.precio.toLocaleString() : 'Consultar'}</div>
      </div>
      <div>
        <span style="font-size: 0.72rem; color: var(--text-secondary);">Superficie</span>
        <div style="font-size: 1rem; font-weight: 700; color: #fff;">${prop.superficie}</div>
      </div>
      <div>
        <span style="font-size: 0.72rem; color: var(--text-secondary);">Ambientes</span>
        <div style="font-size: 1rem; font-weight: 700; color: #fff;">${prop.habitaciones} hab / ${prop.banos} baños</div>
      </div>
      ${prop.apto_credito ? `
        <div>
          <span style="font-size: 0.72rem; color: var(--text-secondary);">Crédito</span>
          <div style="font-size: 0.95rem; font-weight: 700; color: #facc15;">✅ Apto Banco</div>
        </div>
      ` : ''}
    </div>

    <div class="info-block">
      <h4>Potencial de Inversión</h4>
      <p>${prop.potencial_inversion}</p>
    </div>

    ${prop.renta_estimada ? `
      <div class="info-block" style="border-left-color: #10b981;">
        <h4 style="color: #34d399;">Posible Renta Estimada</h4>
        <p>${prop.renta_estimada}</p>
      </div>
    ` : ''}

    <div style="margin-top: 1.75rem; display: flex; justify-content: flex-end; gap: 0.75rem; flex-wrap: wrap;">
      <button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>
      ${prop.operacion === 'Alquiler' ? `
      <a href="requisitos/${getPropertySlug(prop)}.html" target="_blank" rel="noopener" class="btn btn-requisitos">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
        <span>Ver requisitos</span>
      </a>` : ''}
      <button class="btn btn-primary" onclick="closeModal(); prepareVisitSheetForProperty('${escapeJS(prop.nombre)}', '${escapeJS(prop.direccion)}');">
        Crear Ficha de Visita
      </button>
    </div>
  `;
}

function setModalGalleryIndex(idx) {
  const prop = state.propiedades.find(p => p.id === state.modalActivePropId);
  if (!prop || !prop.imagenes) return;

  if (idx >= 0 && idx < prop.imagenes.length) {
    state.modalActiveImgIdx = idx;
    renderPropertyModalContent(prop);
  }
}

function navigateModalGallery(step) {
  const prop = state.propiedades.find(p => p.id === state.modalActivePropId);
  if (!prop || !prop.imagenes || prop.imagenes.length === 0) return;

  let newIdx = state.modalActiveImgIdx + step;
  if (newIdx < 0) newIdx = prop.imagenes.length - 1;
  if (newIdx >= prop.imagenes.length) newIdx = 0;

  setModalGalleryIndex(newIdx);
}

function closeModal() {
  const modal = document.getElementById('propertyModal');
  if (modal) {
    modal.querySelectorAll('video').forEach(v => v.pause());
    modal.classList.remove('active');
  }
}

/**
 * Construye la URL de navegación de Google Maps con la ruta hacia la propiedad
 * desde la ubicación actual del usuario (origin omitido = GPS actual).
 * @param {Object} property
 * @returns {string}
 */
function getGoogleMapsUrl(property) {
  if (!property) return 'https://www.google.com/maps';

  // Si tiene un enlace o coordenadas personalizadas de Google Maps
  if (property.google_maps && property.google_maps.trim()) {
    const raw = property.google_maps.trim();
    // Si es un link web completo (ej: https://maps.app.goo.gl/..., https://goo.gl/maps/..., https://www.google.com/maps/...)
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      return raw;
    }
    // Si son coordenadas (ej: "-34.7812,-58.6712") o un nombre/dirección puntual
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(raw)}`;
  }

  // Fallback con la dirección y localidad
  const parts = [];
  if (property.direccion) parts.push(property.direccion);
  if (property.ubicacion && !property.direccion.toLowerCase().includes(property.ubicacion.toLowerCase())) {
    parts.push(property.ubicacion);
  }
  parts.push('Buenos Aires, Argentina');
  const destination = parts.join(', ');

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

/**
 * Abre Google Maps automáticamente con la ruta hacia la propiedad.
 * @param {number} propId
 */
function openGoogleMapsRoute(propId) {
  const prop = state.propiedades.find(p => p.id === propId);
  if (!prop) {
    console.warn('[Google Maps] Propiedad no encontrada con ID:', propId);
    return;
  }
  const url = getGoogleMapsUrl(prop);
  console.log('[Google Maps] Abriendo ruta hacia:', prop.nombre, '->', url);
  window.open(url, '_blank', 'noopener,noreferrer');
}

window.getGoogleMapsUrl = getGoogleMapsUrl;
window.openGoogleMapsRoute = openGoogleMapsRoute;

function getActiveRoadmap() {
  return currentGeneratedRoadmap || state.activeRoadmap || null;
}

function removePropertyFromRoadmap(propId) {
  const active = getActiveRoadmap();
  if (!active || !active.propiedades) return;
  
  active.propiedades = active.propiedades.filter(p => p.id !== propId);
  currentGeneratedRoadmap = active;
  state.activeRoadmap = active;
  
  renderRoadmapView(active);
}

function generateMultipleVisitSheet() {
  const active = getActiveRoadmap();
  
  if (!active || !active.propiedades || active.propiedades.length === 0) {
    alert("No hay una Hoja de Ruta activa con propiedades. Por favor diseña una Hoja de Ruta primero.");
    return;
  }
  
  const propListStr = active.propiedades.map((p, idx) => `${idx + 1}. ${p.nombre} (${p.tipo || 'Inmueble'}) - [${p.operacion || 'Venta'}]`).join('\n');
  const addressListStr = active.propiedades.map((p, idx) => `${idx + 1}. ${p.direccion || p.ubicacion || '20 de Junio, La Matanza'}`).join('\n');
  
  const propInput = document.getElementById('visitProperty');
  if (propInput) propInput.value = propListStr;
  
  const addrInput = document.getElementById('visitAddress');
  if (addrInput) addrInput.value = addressListStr;
  
  // Set today's date & time
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('visitDate');
  if (dateInput) dateInput.value = today;
  
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const timeInput = document.getElementById('visitTime');
  if (timeInput) timeInput.value = timeStr;
  
  // Pre-fill client name if available
  if (active.cliente) {
    const clientNameInput = document.getElementById('visitClientName');
    if (clientNameInput) clientNameInput.value = active.cliente;

    const signClarificationInput = document.getElementById('visitSignClarification');
    if (signClarificationInput) signClarificationInput.value = active.cliente;
  }

  // Clear signature safely
  try {
    clearSignatureCanvas();
  } catch (err) {
    console.log("Signature clear error:", err);
  }
  
  switchTab('visit-sheet');
}

// Explicitly attach to window
window.generateMultipleVisitSheet = generateMultipleVisitSheet;
window.removePropertyFromRoadmap = removePropertyFromRoadmap;


function printRoadmapPDF() {
  const originalTitle = document.title;
  const active = getActiveRoadmap();
  const clientName = active?.cliente || '';
  const sanitizedClient = clientName ? clientName.replace(/[^a-zA-Z0-9 áéíóúÁÉÍÓÚñÑ_-]/g, '').trim() : '';
  
  document.title = sanitizedClient ? `Hoja de Ruta - ${sanitizedClient}` : 'Hoja de Ruta Inmobiliaria';
  
  window.print();
  
  setTimeout(() => {
    document.title = originalTitle;
  }, 1000);
}

function printVisitSheetPDF() {
  const originalTitle = document.title;
  const clientInput = document.getElementById('visitClientName');
  const clientName = clientInput ? clientInput.value.trim() : '';
  const sanitizedClient = clientName ? clientName.replace(/[^a-zA-Z0-9 áéíóúÁÉÍÓÚñÑ_-]/g, '').trim() : '';
  
  document.title = sanitizedClient ? `Ficha de Visita - ${sanitizedClient}` : 'Ficha de Visita Inmobiliaria';
  
  // Auto-expand all textareas in Visit Sheet so no lines are truncated in PDF
  const textareas = document.querySelectorAll('#view-visit-sheet textarea.visit-input');
  const originalHeights = [];
  textareas.forEach((ta, idx) => {
    originalHeights[idx] = ta.style.height;
    ta.style.height = 'auto';
    ta.style.height = Math.max(ta.scrollHeight + 15, 60) + 'px';
  });

  window.print();
  
  setTimeout(() => {
    document.title = originalTitle;
    textareas.forEach((ta, idx) => {
      ta.style.height = originalHeights[idx] || '';
    });
  }, 1000);
}

// Explicitly attach to window
window.printRoadmapPDF = printRoadmapPDF;
window.printVisitSheetPDF = printVisitSheetPDF;

function toggleVisitRentalFields() {
  const opSelect = document.getElementById('visitOperation');
  const rentalFields = document.getElementById('visitRentalFields');
  if (opSelect && rentalFields) {
    if (opSelect.value === 'Alquiler') {
      rentalFields.style.display = 'block';
    } else {
      rentalFields.style.display = 'none';
    }
  }
}

window.toggleVisitRentalFields = toggleVisitRentalFields;

// ============================================================
// GENERACIÓN DE PDF + COMPARTIR POR WHATSAPP
// ============================================================

/**
 * Muestra un overlay de carga mientras se genera el PDF.
 * Retorna la función para quitarlo.
 */
function showPdfOverlay(clientName) {
  const overlay = document.createElement('div');
  overlay.className = 'pdf-generating-overlay';
  overlay.id = 'pdfGeneratingOverlay';
  overlay.innerHTML = `
    <div class="overlay-spinner"></div>
    <strong>Generando PDF...</strong>
    <p>Preparando propuesta para <em>${clientName || 'el cliente'}</em></p>
  `;
  document.body.appendChild(overlay);
  return () => overlay.remove();
}

// ─────────────────────────────────────────────────────────────
// GENERACIÓN PROGRAMÁTICA DE PDF con jsPDF (sin html2canvas)
// Sin capturas DOM → nunca cuelga, funciona en http:// y file://
// ─────────────────────────────────────────────────────────────

/** Dibuja un encabezado de sección oscuro con texto blanco */
function pdfSection(pdf, title, x, y, w) {
  pdf.setFillColor(18, 18, 24);
  pdf.rect(x, y - 4, w, 7, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.text(title, x + 2, y + 0.5);
  pdf.setTextColor(0, 0, 0);
  return y + 9;
}

/** Genera PDF completo de la Hoja de Ruta */
function buildRoadmapPDF(pdf, roadmap) {
  const W = 210, MARGIN = 14, CW = W - 2 * MARGIN, PH = 297;
  let y = MARGIN;

  const newPageIfNeeded = (need = 25) => {
    if (y + need > PH - MARGIN) { pdf.addPage(); y = MARGIN; }
  };

  // ── Encabezado negro ─────────────────────────────────────────
  pdf.setFillColor(0, 0, 0);
  pdf.rect(MARGIN, y, CW, 26, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.text('IVANA MOLINA & ASOCIADOS BIENES RAÍCES', MARGIN + 4, y + 9);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.text('HOJA DE RUTA DE INVERSIÓN INMOBILIARIA', MARGIN + 4, y + 15);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.text(`HOJA DE RUTA  #${roadmap.id}`, W - MARGIN - 3, y + 9, { align: 'right' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  pdf.text('Matrícula 1048  |  CUIT 27-39.616.147-3', W - MARGIN - 3, y + 15, { align: 'right' });
  y += 32;

  // ── Tabla de datos del cliente ────────────────────────────────
  const c4 = CW / 4;
  pdf.setFillColor(40, 42, 58);
  pdf.rect(MARGIN, y, CW, 7, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  ['Cliente / Inversor', 'Fecha', 'Presupuesto Máx.', 'Operación'].forEach((h, i) => {
    pdf.text(h, MARGIN + c4 * i + 2, y + 5);
  });
  y += 7;

  pdf.setFillColor(248, 249, 252);
  pdf.rect(MARGIN, y, CW, 9, 'F');
  pdf.setDrawColor(200, 205, 215);
  pdf.rect(MARGIN, y, CW, 9);
  pdf.setTextColor(0, 0, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.text(roadmap.cliente || '—', MARGIN + 2, y + 6);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.text(roadmap.fecha || '—', MARGIN + c4 + 2, y + 6);
  pdf.text(
    roadmap.presupuesto > 0
      ? `${roadmap.monedaPresupuesto} ${roadmap.presupuesto.toLocaleString('es-AR')}`
      : 'A convenir',
    MARGIN + c4 * 2 + 2, y + 6
  );
  pdf.text(roadmap.operacion || '—', MARGIN + c4 * 3 + 2, y + 6);
  y += 13;

  if (roadmap.observaciones) {
    pdf.setFont('helvetica', 'italic');
    pdf.setFontSize(8);
    pdf.setTextColor(70, 70, 80);
    const obs = pdf.splitTextToSize('Observaciones: ' + roadmap.observaciones, CW);
    pdf.text(obs, MARGIN, y);
    y += obs.length * 4.5 + 3;
    pdf.setTextColor(0, 0, 0);
  }

  // ── Propiedades ───────────────────────────────────────────────
  y = pdfSection(pdf, 'PROPIEDADES SUGERIDAS EN EL RECORRIDO', MARGIN, y, CW);

  (roadmap.propiedades || []).forEach((p, idx) => {
    newPageIfNeeded(38);

    // Nombre y precio
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(0, 0, 0);
    pdf.text(`${idx + 1}.  ${p.nombre}`, MARGIN, y + 5);

    const priceStr = p.precio > 0
      ? `${p.moneda || 'USD'} ${p.precio.toLocaleString('es-AR')}`
      : 'Consultar';
    pdf.setFontSize(11);
    pdf.text(priceStr, W - MARGIN, y + 5, { align: 'right' });
    y += 8;

    // Dirección
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(70, 70, 80);
    pdf.text(`${p.direccion || ''}  (${p.tipo}  —  ${p.ubicacion || ''})`, MARGIN, y);
    y += 5;

    // Specs
    pdf.setTextColor(0, 0, 0);
    const specs = [
      p.superficie ? `Sup: ${p.superficie}` : '',
      p.habitaciones ? `${p.habitaciones} dorms` : '',
      p.banos ? `${p.banos} baños` : '',
      `Estado: ${p.estado || '—'}`,
      p.apto_credito ? 'Apto Crédito Hipotecario' : '',
      `${p.operacion || ''}`
    ].filter(Boolean).join('   ·   ');
    pdf.setFontSize(8.5);
    pdf.text(specs, MARGIN, y);
    y += 5;

    // Potencial de inversión (2 líneas máx)
    if (p.potencial_inversion) {
      pdf.setFont('helvetica', 'italic');
      pdf.setFontSize(7.5);
      pdf.setTextColor(80, 80, 100);
      const pot = pdf.splitTextToSize(p.potencial_inversion, CW);
      pdf.text(pot.slice(0, 2), MARGIN, y);
      y += Math.min(pot.length, 2) * 4 + 1;
    }

    // Destinos
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7.5);
    pdf.setTextColor(60, 60, 60);
    pdf.text(`Destinos: ${(p.destinos || []).join(', ')}`, MARGIN, y);
    y += 4;

    // Separador
    pdf.setDrawColor(210, 215, 225);
    pdf.line(MARGIN, y + 2, MARGIN + CW, y + 2);
    y += 8;
  });

  // ── Pie de página ─────────────────────────────────────────────
  newPageIfNeeded(10);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.setTextColor(140, 140, 150);
  pdf.text(
    'Ivana Molina & Asociados Bienes Raíces  —  Matrícula 1048  —  CUIT 27-39.616.147-3  —  20 de Junio, Buenos Aires',
    W / 2, PH - 8, { align: 'center' }
  );

  return pdf;
}

/** Genera PDF completo de la Ficha de Visita */
function buildVisitSheetPDF(pdf) {
  const W = 210, MARGIN = 14, CW = W - 2 * MARGIN, PH = 297;
  let y = MARGIN;

  const get = id => (document.getElementById(id)?.value || '').trim();

  const operation    = get('visitOperation');
  const propertyText = get('visitProperty');
  const addressText  = get('visitAddress');
  const visitDate    = get('visitDate');
  const visitTime    = get('visitTime');
  const clientName   = get('visitClientName');
  const clientDNI    = get('visitClientDNI');
  const clientPhone  = get('visitClientPhone');
  const clientEmail  = get('visitClientEmail');
  const signClarif   = get('visitSignClarification');
  const signDNI      = get('visitSignDNI');
  const isRental     = operation === 'Alquiler';
  const col2 = CW / 2 - 3;

  // Fecha formateada
  let formattedDate = visitDate;
  if (visitDate) {
    const [yy, mm, dd] = visitDate.split('-');
    const months = ['enero','febrero','marzo','abril','mayo','junio','julio',
                    'agosto','septiembre','octubre','noviembre','diciembre'];
    formattedDate = `${dd} de ${months[parseInt(mm, 10) - 1]} de ${yy}`;
  }

  // ── Encabezado negro ─────────────────────────────────────────
  pdf.setFillColor(0, 0, 0);
  pdf.rect(MARGIN, y, CW, 26, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(13);
  pdf.text('FICHA DE VISITA INMOBILIARIA', MARGIN + 4, y + 9);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.text('Constancia de Recorrido e Inspección de Inmueble', MARGIN + 4, y + 15);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.text(['Ivana Molina — CORREDORA INMOBILIARIA',
            'Matrícula 1048  |  CUIT 27-39.616.147-3',
            '20 de Junio, Buenos Aires'],
           W - MARGIN - 3, y + 7, { align: 'right' });
  y += 32;

  // ── Sección 1: Inmueble ────────────────────────────────────
  y = pdfSection(pdf, '1.  DATOS DEL / LOS INMUEBLE(S) VISITADO(S)', MARGIN, y, CW);

  // Operación
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(90, 90, 100);
  pdf.text('Operación', MARGIN, y);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);
  pdf.text(operation || '—', MARGIN + 28, y);
  y += 7;

  // Inmueble(s)
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(90, 90, 100);
  pdf.text('Inmueble(s) / Propiedad(es) a Visitar', MARGIN, y);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(0, 0, 0);
  const propLines = pdf.splitTextToSize(propertyText || '—', CW);
  pdf.text(propLines, MARGIN, y + 5);
  y += 5 + propLines.length * 4.5 + 3;

  // Dirección
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(90, 90, 100);
  pdf.text('Dirección / Ubicación(es)', MARGIN, y);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(0, 0, 0);
  const addrLines = pdf.splitTextToSize(addressText || '—', CW);
  pdf.text(addrLines, MARGIN, y + 5);
  y += 5 + addrLines.length * 4.5 + 3;

  // Fecha y Hora en 2 columnas
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(90, 90, 100);
  pdf.text('Fecha de Visita', MARGIN, y);
  pdf.text('Hora', MARGIN + col2 + 6, y);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);
  pdf.text(formattedDate || '—', MARGIN, y + 6);
  pdf.text(visitTime || '—', MARGIN + col2 + 6, y + 6);
  y += 13;

  // ── Sección 2: Interesado ──────────────────────────────────
  y = pdfSection(pdf, '2.  DATOS DEL INTERESADO / COMPRADOR', MARGIN, y, CW);

  // Nombre + DNI
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(90, 90, 100);
  pdf.text('Nombre y Apellido completo', MARGIN, y);
  pdf.text('DNI / CUIT', MARGIN + col2 + 6, y);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);
  pdf.text(clientName || '—', MARGIN, y + 6);
  pdf.text(clientDNI || '—', MARGIN + col2 + 6, y + 6);
  y += 12;

  // Teléfono + Email
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(90, 90, 100);
  pdf.text('Teléfono de Contacto', MARGIN, y);
  pdf.text('Email Personal', MARGIN + col2 + 6, y);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(0, 0, 0);
  pdf.text(clientPhone || '—', MARGIN, y + 6);
  pdf.text(clientEmail || '—', MARGIN + col2 + 6, y + 6);
  y += 14;

  // ── Secciones 3 y 4 (solo alquileres) ──────────────────────
  if (isRental) {
    y = pdfSection(pdf, '3.  DATOS LABORALES Y ECONÓMICOS  (solo alquileres)', MARGIN, y, CW);

    const jobStatus = get('visitJobStatus');
    const company   = get('visitCompany');
    const income    = get('visitIncome');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(90, 90, 100);
    pdf.text('Situación Laboral', MARGIN, y);
    pdf.text('Empresa / Actividad', MARGIN + col2 + 6, y);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9.5);
    pdf.setTextColor(0, 0, 0);
    pdf.text(jobStatus || '—', MARGIN, y + 6);
    pdf.text(company || '—', MARGIN + col2 + 6, y + 6);
    y += 12;

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(90, 90, 100);
    pdf.text('Ingreso Aproximado (Mensual)', MARGIN, y);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9.5);
    pdf.setTextColor(0, 0, 0);
    pdf.text(income || '—', MARGIN, y + 6);
    y += 14;

    y = pdfSection(pdf, '4.  DATOS DE LOCACIÓN  (solo alquileres)', MARGIN, y, CW);

    const people    = get('visitPeople');
    const pets      = get('visitPets');
    const guarantee = get('visitGuarantee');
    const col3      = CW / 3 - 2;

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(90, 90, 100);
    pdf.text('Personas a Habitar', MARGIN, y);
    pdf.text('Mascotas', MARGIN + col3 + 5, y);
    pdf.text('Garantía Presentada', MARGIN + (col3 + 5) * 2, y);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9.5);
    pdf.setTextColor(0, 0, 0);
    pdf.text(people || '—', MARGIN, y + 6);
    pdf.text(pets || '—', MARGIN + col3 + 5, y + 6);
    pdf.text(guarantee || '—', MARGIN + (col3 + 5) * 2, y + 6);
    y += 14;
  }

  // ── Sección firma ──────────────────────────────────────────
  const sigSection = isRental ? '5' : '3';
  y = pdfSection(pdf, `${sigSection}.  CONFORMIDAD Y FIRMA DEL VISITANTE`, MARGIN, y, CW);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(70, 70, 70);
  pdf.text(
    'Dejo constancia de haber visitado e inspeccionado el inmueble precedentemente detallado en la fecha y hora indicadas.',
    MARGIN, y, { maxWidth: CW }
  );
  y += 9;

  // Recuadro de firma
  pdf.setDrawColor(180, 185, 195);
  pdf.setFillColor(250, 250, 252);
  const sigH = 32;
  pdf.rect(MARGIN, y, CW, sigH);

  // Intentar incluir la firma del canvas
  try {
    const sigCanvas = document.getElementById('signatureCanvas');
    if (sigCanvas) {
      const sigData = sigCanvas.toDataURL('image/png');
      // Verificar que no esté vacío (canvas vacío = data URL muy corta)
      if (sigData && sigData.length > 200) {
        pdf.addImage(sigData, 'PNG', MARGIN + 2, y + 1, CW - 4, sigH - 2);
      } else {
        pdf.setTextColor(180, 180, 180);
        pdf.setFontSize(9);
        pdf.text('[ Sin firma ]', W / 2, y + sigH / 2 + 3, { align: 'center' });
      }
    }
  } catch (e) {
    pdf.setTextColor(180, 180, 180);
    pdf.setFontSize(9);
    pdf.text('[ Sin firma ]', W / 2, y + sigH / 2 + 3, { align: 'center' });
  }

  y += sigH + 7;

  // Líneas de aclaración y DNI firmante
  pdf.setDrawColor(0, 0, 0);
  pdf.line(MARGIN,         y + 8, MARGIN + col2,     y + 8);
  pdf.line(MARGIN + col2 + 6, y + 8, MARGIN + CW,    y + 8);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(0, 0, 0);
  pdf.text(signClarif || '', MARGIN, y + 6);
  pdf.text(signDNI || '',    MARGIN + col2 + 6, y + 6);
  pdf.setFontSize(7);
  pdf.setTextColor(100, 100, 100);
  pdf.text('Aclaración de Firma', MARGIN, y + 13);
  pdf.text('DNI Firmante', MARGIN + col2 + 6, y + 13);
  y += 18;

  // Pie de página
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.setTextColor(140, 140, 150);
  pdf.text(
    'Ivana Molina & Asociados Bienes Raíces  —  Matrícula 1048  —  CUIT 27-39.616.147-3  —  20 de Junio, Buenos Aires',
    W / 2, PH - 8, { align: 'center' }
  );

  return pdf;
}

/**
 * Punto de entrada: elige el generador según el tipo y devuelve un Blob PDF.
 * Sin html2canvas, sin DOM capture, sin cuelgues.
 * @param {'roadmap'|'visit'} type
 * @returns {Promise<Blob>}
 */
async function generatePDFBlob(type) {
  console.log('[PDF v3] generatePDFBlob iniciado, type:', type);
  if (!window.jspdf) {
    throw new Error('Librería jsPDF no cargada. Revisá tu conexión a internet.');
  }
  console.log('[PDF v3] jsPDF disponible ✅');
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  if (type === 'roadmap') {
    const roadmap = getActiveRoadmap();
    console.log('[PDF v3] roadmap activo:', roadmap ? `#${roadmap.id}` : 'NULL');
    if (!roadmap) throw new Error('No hay una Hoja de Ruta activa. Generá una primero.');
    buildRoadmapPDF(pdf, roadmap);
  } else {
    buildVisitSheetPDF(pdf);
  }

  console.log('[PDF v3] PDF generado, creando blob...');
  return pdf.output('blob');
}



/**
 * Función principal de compartir por WhatsApp.
 * En móviles usa la Web Share API (el usuario elige el contacto).
 * En desktop descarga el PDF y abre wa.me con mensaje prefijado.
 * @param {'roadmap'|'visit'} type
 * @param {HTMLElement} sourceBtn  Botón que disparó la acción
 */
async function shareViaWhatsApp(type, sourceBtn) {
  console.log('[WPP v3] shareViaWhatsApp llamado, type:', type);
  // Obtener nombre del cliente para el archivo
  const active = getActiveRoadmap();
  const clientName = type === 'roadmap'
    ? (active?.cliente || 'Cliente')
    : (document.getElementById('visitClientName')?.value?.trim() || 'Cliente');

  // Feedback visual inmediato
  const originalHTML = sourceBtn ? sourceBtn.innerHTML : '';
  if (sourceBtn) {
    sourceBtn.disabled = true;
    sourceBtn.innerHTML = `<span class="wpp-spinner"></span> Generando PDF...`;
  }

  const removeOverlay = showPdfOverlay(clientName);

  try {
    const pdfBlob = await generatePDFBlob(type);

    const docLabel = type === 'roadmap' ? 'Hoja-de-Ruta' : 'Ficha-de-Visita';
    const safeClientName = clientName.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ ]/g, '').trim().replace(/\s+/g, '-');
    const fileName = `${docLabel}-${safeClientName}.pdf`;
    const pdfFile = new File([pdfBlob], fileName, { type: 'application/pdf' });

    const shareTitle = type === 'roadmap'
      ? `Hoja de Ruta Inmobiliaria – ${clientName}`
      : `Ficha de Visita Inmobiliaria – ${clientName}`;
    const shareText = type === 'roadmap'
      ? `¡Hola! Te envío la Hoja de Ruta de Inversión personalizada. 🏡\n— Ivana Molina & Asociados Bienes Raíces`
      : `¡Hola! Te envío la Ficha de Visita Inmobiliaria para ${clientName}. 📋\n— Ivana Molina & Asociados Bienes Raíces`;

    removeOverlay();

    // ---- Opción A: Web Share API con archivo (móviles modernos → panel nativo del SO) ----
    if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
      await navigator.share({
        files: [pdfFile],
        title: shareTitle,
        text: shareText
      });
      // Pulso de éxito
      if (sourceBtn) {
        sourceBtn.classList.add('shared-pulse');
        setTimeout(() => sourceBtn.classList.remove('shared-pulse'), 700);
      }
      return;
    }

    // ---- Opción B: Descarga automática + Abrir wa.me (desktop / navegadores sin Web Share) ----
    const blobURL = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobURL;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(blobURL), 5000);

    // Pequeña pausa para que el navegador procese la descarga antes de abrir WhatsApp
    await new Promise(r => setTimeout(r, 400));

    const waText = encodeURIComponent(
      shareText + `\n\n📎 El PDF "${fileName}" se descargó automáticamente. Adjuntalo en esta conversación.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`, '_blank', 'noopener,noreferrer');

  } catch (err) {
    removeOverlay();
    // Ignorar si el usuario canceló el panel de compartir
    if (err.name === 'AbortError') return;
    // Para cualquier otro error, mostrar mensaje amigable
    console.error('[shareViaWhatsApp]', err);
    alert(`⚠️ No se pudo generar el PDF.\nDetalle: ${err.message}`);
  } finally {
    if (sourceBtn) {
      sourceBtn.disabled = false;
      sourceBtn.innerHTML = originalHTML;
    }
    // Asegurarse de quitar el overlay si aún existe
    const overlay = document.getElementById('pdfGeneratingOverlay');
    if (overlay) overlay.remove();
  }
}

window.shareViaWhatsApp = shareViaWhatsApp;
