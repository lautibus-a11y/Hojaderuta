/**
 * BUILDER AUTOMATIZADO DE REQUISITOS INMOBILIARIOS
 * Ivana Molina & Asociados Bienes Raíces
 * 
 * Escanea las carpetas de propiedades, extrae texto de PDFs si existen,
 * y compila páginas HTML estáticas ultra-profesionales y responsive
 * en /requisitos/<slug>.html para cada propiedad.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const PROPS_FILE = path.join(ROOT_DIR, 'data', 'propiedades.json');
const REQUISITOS_DIR = path.join(ROOT_DIR, 'requisitos');

if (!fs.existsSync(REQUISITOS_DIR)) {
  fs.mkdirSync(REQUISITOS_DIR, { recursive: true });
}

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Mapeo canónico de slugs limpios y únicos para cada propiedad
const SLUG_MAP = {
  1: 'casa-quinta-ejercito-de-los-andes-venta',
  2: 'la-rosalia-simona-alquiler',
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
  20: 'cosquin-1120', // Explicit slug from user specification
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

/**
 * Encuentra la carpeta física de la propiedad basada en sus imágenes
 */
function findPropertyDirectory(prop) {
  if (prop.imagenes && prop.imagenes.length > 0) {
    const firstImg = prop.imagenes[0];
    const relDir = path.dirname(firstImg);
    const absDir = path.join(ROOT_DIR, relDir);
    if (fs.existsSync(absDir)) {
      return absDir;
    }
  }
  return null;
}

/**
 * Busca archivos PDF en la carpeta de la propiedad
 */
function findPdfInDir(dirPath) {
  if (!dirPath || !fs.existsSync(dirPath)) return null;
  try {
    const files = fs.readdirSync(dirPath);
    const pdfFile = files.find(f => f.toLowerCase().endsWith('.pdf'));
    if (pdfFile) {
      return path.join(dirPath, pdfFile);
    }
    // Buscar en subdirectorios si existieran
    for (const f of files) {
      const fullPath = path.join(dirPath, f);
      if (fs.statSync(fullPath).isDirectory()) {
        const subFiles = fs.readdirSync(fullPath);
        const subPdf = subFiles.find(sf => sf.toLowerCase().endsWith('.pdf'));
        if (subPdf) return path.join(fullPath, subPdf);
      }
    }
  } catch (err) {
    console.error('Error buscando PDF en ' + dirPath, err);
  }
  return null;
}

/**
 * Extrae texto de un archivo PDF
 */
async function extractTextFromPdf(pdfPath) {
  return null;
}

/**
 * Genera el HTML de requisitos para una propiedad
 */
function generateHtmlPage(prop, slug, pdfContent) {
  if (slug === 'galpon-comercial-balladares-pontevedra' || prop.id === 38) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Checklist de Requisitos y Documentación para Inquilino: Galpón Comercial Balladares – Pontevedra - Ivana Molina & Asociados Bienes Raíces.">
  <title>Requisitos de Alquiler: Galpón Comercial Balladares – Pontevedra | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>

      <div class="header-actions-right">
        <a href="../index.html" class="btn btn-secondary btn-sm btn-back-home">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver a la Web</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Contenedor Principal -->
  <main class="req-main-container">

    <!-- Ficha de Encabezado Corporativo de la Inmobiliaria -->
    <div class="requisitos-card glass-panel" style="margin-bottom: 1.5rem; padding: 1.35rem 1.75rem; border-color: rgba(255, 255, 255, 0.15);">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h2 style="font-size: 1.15rem; font-weight: 800; color: #ffffff; margin-bottom: 0.25rem; letter-spacing: 0.02em;">
            IVANA MOLINA & ASOC. BIENES RAÍCES
          </h2>
          <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">
            📍 <strong>Dirección:</strong> Manuel Castro 1420, 20 de Junio, La Matanza.
          </p>
        </div>
        <div style="display: flex; gap: 1.25rem; flex-wrap: wrap; font-size: 0.84rem; color: var(--text-secondary);">
          <div>
            📞 <strong>Tel:</strong> <a href="tel:01168091223" style="color: #ffffff; text-decoration: none;">011-6809 1223</a> / <a href="tel:01144051974" style="color: #ffffff; text-decoration: none;">011-4405 1974</a>
          </div>
          <div>
            ✉️ <strong>Mail:</strong> <a href="mailto:info@molinaivana.com.ar" style="color: #34d399; text-decoration: underline;">info@molinaivana.com.ar</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Hero Banner de la Propiedad -->
    <div class="req-hero-card glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-image-wrap">
          <img src="../assets/imagenes/pontevedra/Alquiler/Pontevedra-galpon/wm_limpia_01_WhatsApp_Image_2026-05-11_at_16_51_34__1_.jpg" alt="Galpón Comercial Balladares – Pontevedra" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler Comercial</span>
            <span class="card-badge-status status-lista">Excelente</span>
          </div>
        </div>

        <div class="req-hero-info">
          <div class="req-chip-label">
            <span>CHECKLIST DE REQUISITOS Y DOCUMENTACIÓN PARA INQUILINO</span>
          </div>
          <h1 class="req-prop-title">Galpón Comercial Balladares – Pontevedra</h1>
          <p class="req-prop-address">📍 Balladares 4388, esquina Valparaíso, Pontevedra, Merlo</p>
          
          <div class="req-quick-specs">
            <div class="spec-box">
              <span class="spec-label">Canon Mensual</span>
              <span class="spec-val highlight">$2.500.000</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Inmueble</span>
              <span class="spec-val">Depósito / Galpón</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Plazo Locativo</span>
              <span class="spec-val">24 meses (2 años)</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Superficie Cub.</span>
              <span class="spec-val">242 m² (11x22m)</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Semicubierta</span>
              <span class="spec-val">507 m²</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Instalación</span>
              <span class="spec-val">Trifásica / Cortinas eléct.</span>
            </div>
          </div>

          <div class="req-hero-actions">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20propiedad%20%22Galp%C3%B3n%20Comercial%20Balladares%20%E2%80%93%20Pontevedra%22%20(Balladares%204388%2C%20esquina%20Valpara%C3%ADso%2C%20Pontevedra%2C%20Merlo).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20para%20coordinar%20el%20siguiente%20paso." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="../index.html" class="btn btn-secondary">
              Ver en el Catálogo
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido Detallado de Requisitos -->
    <div class="req-content-body">
      
      <!-- Bloque 1: Montos de Ingreso y Conceptos Financieros -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>1. Montos de Ingreso y Conceptos Financieros</h2>
            <p>Liquidación inicial de ingreso y conceptos correspondientes a la firma del contrato (Plazo: 24 meses / 2 años).</p>
          </div>
        </div>
        
        <div class="requisitos-grid" style="margin-bottom: 1.5rem;">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de alquiler por adelantado</strong>
              <span>$2.500.000 (pesos argentinos).</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de honorarios inmobiliarios</strong>
              <span>$2.500.000 (pesos argentinos).</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Depósito en garantía</strong>
              <span>USD 2.000 (dólares estadounidenses, billete).</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Gastos de certificación de firmas</strong>
              <span>A cargo del inquilino (cobrado según arancel vigente de la escribanía actuante).</span>
            </div>
          </div>
          <div class="req-item" style="grid-column: 1 / -1;">
            <div class="req-check">✓</div>
            <div>
              <strong>Sellado de Contrato (ARBA / Provincia de Bs. As.)</strong>
              <span>A cargo del inquilino (consultar alícuota aplicable según la normativa fiscal local vigente).</span>
            </div>
          </div>
        </div>

        <!-- Resumen de Liquidación -->
        <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.35); padding: 1.25rem 1.5rem; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: #34d399; letter-spacing: 0.05em; display: block;">Resumen Financiero Inicial</span>
            <strong style="font-size: 1.35rem; color: #ffffff;">$5.000.000 ARS + USD 2.000</strong>
          </div>
          <span style="font-size: 0.88rem; color: var(--text-secondary);">+ Gastos de certificación de firmas y sellado de contrato</span>
        </div>
      </div>

      <!-- Bloque 2: Documentación e Impuestos del Locatario (Responsable Inscripto) -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>2. Documentación e Impuestos del Locatario (Responsable Inscripto)</h2>
            <p>Requisitos formales, fiscales y societarios para la acreditación del locatario.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Constancia de inscripción en ARCA (ex-AFIP)</strong>
              <span>Estado activo como Responsable Inscripto.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Acreditación de ingresos</strong>
              <span>Últimas declaraciones juradas de IVA / Ganancias o Certificación de Ingresos emitida por Contador Público con firma certificada por el CPCECABA o CPCEPBA.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Documento de Identidad (DNI)</strong>
              <span>Copia frente y dorso del titular / firmante.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>En caso de ser Sociedad (S.A. / S.R.L.)</strong>
              <span>Estatuto social, acta de designación de autoridades vigentes y poderes de representación legal correspondientes.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Obligaciones y Gastos Recurrentes a Cargo del Inquilino -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">⚙️</div>
          <div>
            <h2>3. Obligaciones y Gastos Recurrentes a Cargo del Inquilino</h2>
            <p>Servicios, seguros y coberturas obligatorias durante todo el período contractual.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item" style="border-left: 3px solid #f59e0b;">
            <div class="req-check" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border-color: rgba(245, 158, 11, 0.35);">✓</div>
            <div>
              <strong>Seguro contra incendio</strong>
              <span>Contratación obligatoria de póliza de incendio y responsabilidad civil a favor del locador durante todo el plazo de 24 meses.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #3b82f6;">
            <div class="req-check" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border-color: rgba(59, 130, 246, 0.35);">✓</div>
            <div>
              <strong>Tasa Municipal / Tasas Locales</strong>
              <span>A cargo del locatario según liquidación emitida por el municipio correspondiente (Municipio de Merlo).</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #10b981;">
            <div class="req-check" style="background: rgba(16, 185, 129, 0.15); color: #34d399; border-color: rgba(16, 185, 129, 0.35);">✓</div>
            <div>
              <strong>Servicios del galpón</strong>
              <span>Cambio de titularidad o alta de servicios de luz (fuerza motriz / trifásica si corresponde) y agua.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Tenés dudas sobre los requisitos o querés coordinar una visita?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20propiedad%20%22Galp%C3%B3n%20Comercial%20Balladares%20%E2%80%93%20Pontevedra%22%20(Balladares%204388%2C%20esquina%20Valpara%C3%ADso%2C%20Pontevedra%2C%20Merlo).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20para%20coordinar%20el%20siguiente%20paso." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Inicio</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }

  if (slug === 'la-rosalia-simona-alquiler' || prop.id === 2) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos de Alquiler para La Rosalía - Ivana Molina & Asociados Bienes Raíces. Casa quinta con pileta en 20 de Junio.">
  <title>Requisitos de Alquiler: La Rosalía | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>

      <div class="header-actions-right">
        <a href="../index.html" class="btn btn-secondary btn-sm btn-back-home">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver a la Web</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Contenedor Principal -->
  <main class="req-main-container">

    <!-- Ficha de Encabezado Corporativo de la Inmobiliaria -->
    <div class="requisitos-card glass-panel" style="margin-bottom: 1.5rem; padding: 1.35rem 1.75rem; border-color: rgba(255, 255, 255, 0.15);">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h2 style="font-size: 1.15rem; font-weight: 800; color: #ffffff; margin-bottom: 0.25rem; letter-spacing: 0.02em;">
            IVANA MOLINA & ASOC. BIENES RAÍCES
          </h2>
          <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">
            📍 <strong>Dirección:</strong> Manuel Castro 1420, 20 de Junio, La Matanza.
          </p>
        </div>
        <div style="display: flex; gap: 1.25rem; flex-wrap: wrap; font-size: 0.84rem; color: var(--text-secondary);">
          <div>
            📞 <strong>Tel:</strong> <a href="tel:01168091223" style="color: #ffffff; text-decoration: none;">011-6809 1223</a> / <a href="tel:01144051974" style="color: #ffffff; text-decoration: none;">011-4405 1974</a>
          </div>
          <div>
            ✉️ <strong>Mail:</strong> <a href="mailto:info@molinaivana.com.ar" style="color: #34d399; text-decoration: underline;">info@molinaivana.com.ar</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Hero Banner de la Propiedad -->
    <div class="req-hero-card glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-image-wrap">
          <img src="../assets/imagenes/20-de-junio/alquiler/la-rosalia-simona/1.webp" alt="La Rosalía - Casa Quinta con Pileta" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler</span>
            <span class="card-badge-status status-lista">Vivienda Permanente</span>
          </div>
        </div>

        <div class="req-hero-info">
          <div class="req-chip-label">
            <span>ALQUILER DE CASA QUINTA CON PILETA</span>
          </div>
          <h1 class="req-prop-title">La Rosalía</h1>
          <p class="req-prop-address">📍 Copahue esquina Rico, 20 de Junio, Partido de La Matanza, Buenos Aires.</p>
          
          <div class="req-quick-specs">
            <div class="spec-box">
              <span class="spec-label">Canon Mensual</span>
              <span class="spec-val highlight">$1.250.000</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Terreno</span>
              <span class="spec-val">2.100 m²</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Ambientes</span>
              <span class="spec-val">5 amb. (3 hab.)</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Acceso</span>
              <span class="spec-val">Ripio</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Período</span>
              <span class="spec-val">2 Años</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Destino</span>
              <span class="spec-val">Vivienda Permanente</span>
            </div>
          </div>

          <div class="req-hero-actions">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20propiedad%20%22La%20Rosal%C3%ADa%22%20(Copahue%20esquina%20Rico%2C%2020%20de%20Junio).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20para%20coordinar%20el%20siguiente%20paso." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="../index.html" class="btn btn-secondary">
              Ver en el Catálogo
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido Detallado de Requisitos -->
    <div class="req-content-body">
      
      <!-- Bloque 1: Descripción Detallada de la Casa -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🏡</div>
          <div>
            <h2>Descripción Detallada de la Casa</h2>
            <p>Características arquitectónicas, distribución de ambientes y equipamiento exterior.</p>
          </div>
        </div>
        
        <div style="color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem;">
          <p style="margin-bottom: 1rem;">
            Casa quinta de <strong>5 ambientes</strong>, desarrollada sobre un amplio terreno con espacios pensados para el descanso y la recreación.
          </p>
          <p style="margin-bottom: 1rem;">
            La propiedad dispone de <strong>tres habitaciones</strong>, un <strong>amplio living con sala de estar</strong>, <strong>cocina-comedor integrada</strong> y un <strong>baño completo</strong>.
          </p>
          <p style="margin-bottom: 1rem;">
            En el exterior cuenta con un <strong>quincho equipado con parrilla</strong> y una <strong>pileta de fibra de vidrio de aproximadamente 8 x 3 metros</strong>, brindando un entorno ideal para disfrutar al aire libre.
          </p>
          <p style="margin-bottom: 0;">
            La distribución de los ambientes ofrece comodidad y funcionalidad, combinando espacios interiores amplios con un sector exterior destinado al esparcimiento.
          </p>
        </div>
      </div>

      <!-- Bloque 2: Requisitos de Alquiler e Ingreso -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>Requisitos de Alquiler</h2>
            <p>Liquidación inicial de ingreso y conceptos correspondientes a la firma del contrato.</p>
          </div>
        </div>
        
        <div class="requisitos-grid" style="margin-bottom: 1.5rem;">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Ingreso</strong>
              <span>$1.250.000 (primer mes de alquiler)</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Depósito</strong>
              <span>$1.250.000 (garantía contractual)</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Honorarios</strong>
              <span>$1.250.000 (honorarios profesionales de corretaje)</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Gastos Administrativos</strong>
              <span>Gastos administrativos y pedidos de informes de dominio e inhibición.</span>
            </div>
          </div>
        </div>

        <!-- Total Liquidación -->
        <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.35); padding: 1.25rem 1.5rem; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: #34d399; letter-spacing: 0.05em; display: block;">Liquidación Inicial Requerida</span>
            <strong style="font-size: 1.35rem; color: #ffffff;">TOTAL: $3.750.000</strong>
          </div>
          <span style="font-size: 0.88rem; color: var(--text-secondary);">+ gastos administrativos y pedidos de informes</span>
        </div>
      </div>

      <!-- Bloque 3: Garantías -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>Garantías</h2>
            <p>Opciones de respaldo válidas para la locación.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Inmueble de familiar directo con escritura de dominio válida e informes de dominio e inhibición favorables.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de fianza emitida por compañías aseguradoras de primer nivel (Finaer, Premium Group, Garantía Ya, etc.).</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Actualización -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📈</div>
          <div>
            <h2>Actualización del Canon Locativo</h2>
            <p>Modalidad de ajuste periódico estipulada en el contrato.</p>
          </div>
        </div>
        <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-subtle); padding: 1.25rem 1.5rem; border-radius: var(--radius-md);">
          <p style="font-size: 0.95rem; color: #ffffff; margin: 0; line-height: 1.6;">
            <strong>Actualización cuatrimestral</strong> según el <strong>Índice de Precios al Consumidor (IPC)</strong>, con un mínimo del <strong>12%</strong>.
          </p>
        </div>
      </div>

      <!-- Bloque 5: Condiciones a Tener en Cuenta -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">⚠️</div>
          <div>
            <h2>Condiciones a Tener en Cuenta</h2>
            <p>Normas de convivencia y obligaciones contractuales particulares del inmueble.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item" style="border-left: 3px solid #ef4444;">
            <div class="req-check" style="background: rgba(239, 68, 68, 0.15); color: #f87171; border-color: rgba(239, 68, 68, 0.35);">✕</div>
            <div>
              <strong>Eventos Prohibidos</strong>
              <span>No pueden realizarse eventos en la propiedad. Destino exclusivo de vivienda familiar permanente.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #f59e0b;">
            <div class="req-check" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border-color: rgba(245, 158, 11, 0.35);">✓</div>
            <div>
              <strong>Seguro Contra Incendios</strong>
              <span>Seguro contra incendios obligatorio durante todo el período de locación.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #3b82f6;">
            <div class="req-check" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border-color: rgba(59, 130, 246, 0.35);">✓</div>
            <div>
              <strong>Tasas Generales</strong>
              <span>El impuesto de Tasas Generales queda a cargo del inquilino.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Tenés dudas sobre los requisitos o querés coordinar una visita?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20propiedad%20%22La%20Rosal%C3%ADa%22%20(Copahue%20esquina%20Rico%2C%2020%20de%20Junio).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20para%20coordinar%20el%20siguiente%20paso." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Inicio</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }

  if (slug === 'la-camella-alquiler' || prop.id === 30) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Propuesta y requisitos de alquiler para La Camella - Ivana Molina & Asociados Bienes Raíces. Casa en 20 de Junio con pileta y arboleda.">
  <title>Requisitos de Alquiler: La Camella | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>

      <div class="header-actions-right">
        <a href="../index.html" class="btn btn-secondary btn-sm btn-back-home">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver a la Web</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Contenedor Principal -->
  <main class="req-main-container">

    <!-- Ficha de Encabezado Corporativo e Institucional de la Inmobiliaria -->
    <div class="requisitos-card glass-panel" style="margin-bottom: 1.5rem; padding: 1.5rem 1.75rem; border-color: rgba(255, 255, 255, 0.15);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1.25rem;">
        <div>
          <h2 style="font-size: 1.2rem; font-weight: 800; color: #ffffff; margin-bottom: 0.35rem; letter-spacing: 0.02em;">
            IVANA MOLINA & ASOC. BIENES RAÍCES
          </h2>
          <div style="display: inline-block; background: rgba(255, 255, 255, 0.08); padding: 0.25rem 0.65rem; border-radius: 4px; font-size: 0.76rem; font-weight: 700; color: var(--text-secondary); margin-bottom: 0.5rem; letter-spacing: 0.04em;">
            MARTILLERA PÚBLICA, CORREDORA INMOBILIARIA Y ADMINISTRADORA DE CONSORCIOS • MATRÍCULA N.º 1048
          </div>
          <p style="font-size: 0.86rem; color: var(--text-secondary); margin: 0;">
            📍 <strong>Dirección:</strong> Manuel Castro 1420, 20 de Junio, La Matanza.
          </p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.86rem; color: var(--text-secondary);">
          <div>
            📞 <strong>Tel:</strong> <a href="tel:01168091223" style="color: #ffffff; text-decoration: none;">011-6809 1223</a> / <a href="tel:01144051974" style="color: #ffffff; text-decoration: none;">011-4405 1974</a>
          </div>
          <div>
            ✉️ <strong>Mail:</strong> <a href="mailto:molinaivanabr@gmail.com" style="color: #34d399; text-decoration: underline;">molinaivanabr@gmail.com</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Hero Banner de la Propiedad -->
    <div class="req-hero-card glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-image-wrap">
          <img src="../assets/imagenes/20-de-junio/alquiler/La Camella alquiler/wm_PORTADA.webp" alt="La Camella - Casa en 20 de Junio" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler</span>
            <span class="card-badge-status status-lista">Destino Vivienda</span>
          </div>
        </div>
        <div class="req-hero-info">
          <div class="req-chip-label">
            <span>PROPUESTA DE ALQUILER CON DESTINO A VIVIENDA – 20 DE JUNIO</span>
          </div>
          <h1 class="req-prop-title">La Camella</h1>
          <p class="req-prop-address">📍 Casaffouths 725, 20 de Junio, La Matanza.</p>
          
          <div class="req-quick-specs">
            <div class="spec-box">
              <span class="spec-label">Canon Mensual</span>
              <span class="spec-val highlight">$750.000</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Habitaciones</span>
              <span class="spec-val">2 hab. + vestidor</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Baños</span>
              <span class="spec-val">2 baños completos</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Pileta</span>
              <span class="spec-val">9 x 5 m (prof. 2,20 m)</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Contrato</span>
              <span class="spec-val">2 Años</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Ubicación</span>
              <span class="spec-val">A 2½ cdras. asfalto</span>
            </div>
          </div>

          <div class="req-hero-actions">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20propiedad%20%22La%20Camella%22%20(Casaffouths%20725%2C%2020%20de%20Junio).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20para%20coordinar%20el%20siguiente%20paso." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="../index.html" class="btn btn-secondary">
              Ver en el Catálogo
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido Detallado de Requisitos -->
    <div class="req-content-body">
      
      <!-- Bloque 1: Descripción -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🏡</div>
          <div>
            <h2>Descripción</h2>
            <p>Detalle de comodidades, distribución y entorno exterior de la propiedad.</p>
          </div>
        </div>
        
        <div style="color: var(--text-secondary); line-height: 1.75; font-size: 0.95rem;">
          <p style="margin-bottom: 1rem;">
            Casa con <strong>amplio living-comedor</strong>, <strong>cocina equipada con bajo mesada y alacena de algarrobo</strong>, y <strong>mesada de mármol granito</strong>.
          </p>
          <p style="margin-bottom: 1rem;">
            Dispone de <strong>dos habitaciones</strong>, un <strong>amplio vestidor</strong> y <strong>dos baños</strong>.
          </p>
          <p style="margin-bottom: 1rem;">
            En el exterior cuenta con <strong>quincho con parrilla</strong>, <strong>pileta de aproximadamente 9 x 5 metros y 2,20 metros de profundidad</strong>, además de una destacada <strong>arboleda añosa</strong>.
          </p>
          <p style="margin-bottom: 0;">
            La propiedad se encuentra muy bien ubicada, a aproximadamente <strong>dos cuadras y media del asfalto</strong> (Casaffouths 725, 20 de Junio, La Matanza).
          </p>
        </div>
      </div>

      <!-- Bloque 2: Requisitos de Alquiler -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>Requisitos de Alquiler</h2>
            <p>Valores y conceptos correspondientes para el ingreso a la propiedad.</p>
          </div>
        </div>
        
        <div class="requisitos-grid" style="margin-bottom: 1.5rem;">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Ingreso</strong>
              <span>$750.000 (primer mes de alquiler adelantado)</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Depósito de Garantía</strong>
              <span>$750.000 (depósito en garantía contractual)</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Honorarios</strong>
              <span>$750.000 (honorarios por intervención profesional)</span>
            </div>
          </div>
        </div>

        <!-- Total Liquidación -->
        <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.35); padding: 1.25rem 1.5rem; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: #34d399; letter-spacing: 0.05em; display: block;">Total Ingreso Inicial</span>
            <strong style="font-size: 1.35rem; color: #ffffff;">TOTAL: $2.250.000</strong>
          </div>
          <span style="font-size: 0.88rem; color: var(--text-secondary);">(Ingreso + Depósito + Honorarios)</span>
        </div>
      </div>

      <!-- Bloque 3: Garantías -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>Garantías</h2>
            <p>Se deberá presentar <strong>alguna de las siguientes garantías</strong>:</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Escritura de dominio válida. Pedido de informes a cargo del inquilino.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Recibos de Sueldo</h3>
            </div>
            <p>3 recibos de sueldo que dupliquen el valor del alquiler.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 3</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de fianza o caución emitida por compañías de primer nivel.</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Actualización y Duración del Contrato -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📈</div>
          <div>
            <h2>Actualización y Duración del Contrato</h2>
            <p>Plazo locativo y esquema de ajuste económico periódico.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item" style="border-left: 3px solid #3b82f6;">
            <div class="req-check" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border-color: rgba(59, 130, 246, 0.35);">📅</div>
            <div>
              <strong>Duración del Contrato</strong>
              <span>Dos (2) años de locación.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #10b981;">
            <div class="req-check" style="background: rgba(16, 185, 129, 0.15); color: #34d399; border-color: rgba(16, 185, 129, 0.35);">📊</div>
            <div>
              <strong>Esquema de Actualización</strong>
              <span>Aumento cada <strong>4 meses</strong> con un <strong>12% mínimo</strong> regido por <strong>IPC</strong>.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Tenés dudas sobre los requisitos o querés coordinar una visita?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20propiedad%20%22La%20Camella%22%20(Casaffouths%20725%2C%2020%20de%20Junio).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20para%20coordinar%20el%20siguiente%20paso." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Inicio</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }

  if (slug === 'castaneda-235-alquiler' || prop.id === 33) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones para Cabaña con Pileta – Castañeda 235 - Ivana Molina Bienes Raíces y Asociados.">
  <title>Requisitos de Alquiler: Cabaña con Pileta – Castañeda 235 | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>

      <div class="header-actions-right">
        <a href="../index.html" class="btn btn-secondary btn-sm btn-back-home">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver a la Web</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Contenedor Principal -->
  <main class="req-main-container">

    <!-- Ficha de Encabezado Corporativo de la Inmobiliaria -->
    <div class="requisitos-card glass-panel" style="margin-bottom: 1.5rem; padding: 1.35rem 1.75rem; border-color: rgba(255, 255, 255, 0.15);">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h2 style="font-size: 1.15rem; font-weight: 800; color: #ffffff; margin-bottom: 0.25rem; letter-spacing: 0.02em;">
            IVANA MOLINA & ASOC. BIENES RAÍCES
          </h2>
          <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">
            📍 <strong>Dirección:</strong> Manuel Castro 1420, 20 de Junio, La Matanza.
          </p>
        </div>
        <div style="display: flex; gap: 1.25rem; flex-wrap: wrap; font-size: 0.84rem; color: var(--text-secondary);">
          <div>
            📞 <strong>Tel:</strong> <a href="tel:01168091223" style="color: #ffffff; text-decoration: none;">011-6809 1223</a> / <a href="tel:01144051974" style="color: #ffffff; text-decoration: none;">011-4405 1974</a>
          </div>
          <div>
            ✉️ <strong>Mail:</strong> <a href="mailto:info@molinaivana.com.ar" style="color: #34d399; text-decoration: underline;">info@molinaivana.com.ar</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Hero Banner de la Propiedad -->
    <div class="req-hero-card glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-image-wrap">
          <img src="../assets/imagenes/pontevedra/Alquiler/castaneda-235/Castanieda_Portada.webp" alt="Cabaña con Pileta – Castañeda 235" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler Permanente</span>
            <span class="card-badge-status status-lista">Excelente Estado</span>
          </div>
        </div>

        <div class="req-hero-info">
          <div class="req-chip-label">
            <span>PLIEGO DE REQUISITOS Y CONDICIONES</span>
          </div>
          <h1 class="req-prop-title">Alquiler de Cabaña con Pileta – Vivienda Permanente</h1>
          <p class="req-prop-address">📍 Castañeda 235, entre Camilo Torres y Cosquín, 20 de Junio, Partido de La Matanza, Buenos Aires</p>
          
          <div class="req-quick-specs">
            <div class="spec-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="spec-val highlight">ARS $770.000</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Destino</span>
              <span class="spec-val">Vivienda Permanente</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Período</span>
              <span class="spec-val">1 Año de Locación</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Terreno</span>
              <span class="spec-val">600 m²</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Ambientes</span>
              <span class="spec-val">4 Ambientes (PB + PA)</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Acceso</span>
              <span class="spec-val">Ripio</span>
            </div>
          </div>

          <div class="req-hero-actions">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Alquiler%20de%20la%20Caba%C3%B1a%20con%20Pileta%20en%20Casta%C3%B1eda%20235%20(20%20de%20Junio).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="../index.html" class="btn btn-secondary">
              Ver en el Catálogo
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido Detallado de Requisitos -->
    <div class="req-content-body">

      <!-- Bloque 0: Descripción Detallada de la Casa -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🏡</div>
          <div>
            <h2>Descripción Detallada de la Propiedad</h2>
            <p>Espacios pensados para el confort diario, el descanso y la recreación.</p>
          </div>
        </div>
        <div style="color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem;">
          <p style="margin-bottom: 0.85rem;">
            Cabaña de <strong>4 ambientes</strong>, desarrollada sobre un amplio terreno de <strong>600 m²</strong> con espacios pensados para el descanso y la recreación.
          </p>
          <div class="requisitos-grid" style="margin-top: 1rem; margin-bottom: 1rem;">
            <div class="req-item">
              <div class="req-check">✓</div>
              <div>
                <strong>Planta Baja</strong>
                <span>Dispone de 2 habitaciones, amplio living, cocina-comedor integrada y baño completo.</span>
              </div>
            </div>
            <div class="req-item">
              <div class="req-check">✓</div>
              <div>
                <strong>Planta Alta</strong>
                <span>Cuenta con una amplia habitación con balcón privado.</span>
              </div>
            </div>
            <div class="req-item" style="grid-column: 1 / -1;">
              <div class="req-check">✓</div>
              <div>
                <strong>Sector Exterior y Esparcimiento</strong>
                <span>Galería cubierta con parrilla y pileta de fibra de vidrio de aprox. 5x3 metros, brindando un entorno ideal para disfrutar al aire libre.</span>
              </div>
            </div>
          </div>
          <p style="margin: 0; font-size: 0.88rem; color: var(--text-muted);">
            • <strong>Terreno:</strong> 600 m² &nbsp;|&nbsp; • <strong>Acceso:</strong> Ripio &nbsp;|&nbsp; • <strong>Período:</strong> 1 (un) año de locación destinado a vivienda permanente.
          </p>
        </div>
      </div>

      <!-- Bloque 1: Liquidación Inicial de Ingreso -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>Requisitos de Alquiler y Liquidación de Ingreso</h2>
            <p>Detalle de conceptos requeridos para la suscripción del contrato de locación.</p>
          </div>
        </div>
        
        <div class="requisitos-grid" style="margin-bottom: 1.5rem;">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Ingreso (Adelantado)</strong>
              <span>$770.000 (pesos argentinos).</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Depósito en Garantía</strong>
              <span>$770.000 (pesos argentinos).</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Honorarios Inmobiliarios</strong>
              <span>$770.000 (pesos argentinos).</span>
            </div>
          </div>
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Gastos Administrativos e Informes</strong>
              <span>Más gastos administrativos y pedidos de informes de dominio / inhibición.</span>
            </div>
          </div>
        </div>

        <!-- Resumen Total Financiero -->
        <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.35); padding: 1.25rem 1.5rem; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: #34d399; letter-spacing: 0.05em; display: block;">Total Inicial Requerido</span>
            <strong style="font-size: 1.45rem; color: #ffffff;">$2.310.000 ARS</strong>
          </div>
          <span style="font-size: 0.88rem; color: var(--text-secondary);">+ Gastos administrativos y pedidos de informes</span>
        </div>
      </div>

      <!-- Bloque 2: Actualización Contractual -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📈</div>
          <div>
            <h2>Actualización del Canon Locativo</h2>
            <p>Condición y periodicidad de ajuste durante el año de vigencia.</p>
          </div>
        </div>
        <div class="req-item" style="border-left: 3px solid #38bdf8;">
          <div class="req-check" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8; border-color: rgba(56, 189, 248, 0.35);">✓</div>
          <div>
            <strong>Ajuste Cuatrimestral por IPC (Mínimo 10%)</strong>
            <span>Actualización cuatrimestral según el Índice de Precios al Consumidor (IPC) publicado por el INDEC, estableciéndose un piso mínimo del 10% por cuatrimestre.</span>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>Garantías Aceptadas (Presentar una de las siguientes)</h2>
            <p>Opciones respaldatorias válidas para el contrato.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Inmueble que no posea gravámenes, embargos ni se encuentre constituido como bien de familia. Se solicitarán informes de dominio e inhibiciones.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza emitida a través de compañías avaladas (Finaer, Respaldar, Garantía Ya, Premium Group, etc.). Gestión ágil con aprobación rápida.</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Condiciones a Tener en Cuenta -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">⚠️</div>
          <div>
            <h2>Condiciones a Tener en Cuenta</h2>
            <p>Normas de convivencia y obligaciones obligatorias para el inmueble.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item" style="border-left: 3px solid #ef4444;">
            <div class="req-check" style="background: rgba(239, 68, 68, 0.15); color: #f87171; border-color: rgba(239, 68, 68, 0.35);">✕</div>
            <div>
              <strong>No pueden hacerse eventos</strong>
              <span>Inmueble destinado exclusivamente para vivienda familiar permanente; prohibida la realización de fiestas, eventos masivos o actividades comerciales.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #ef4444;">
            <div class="req-check" style="background: rgba(239, 68, 68, 0.15); color: #f87171; border-color: rgba(239, 68, 68, 0.35);">✕</div>
            <div>
              <strong>No se aceptan mascotas</strong>
              <span>Cláusula estricta de admisión sin animales domésticos.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #f59e0b;">
            <div class="req-check" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border-color: rgba(245, 158, 11, 0.35);">✓</div>
            <div>
              <strong>Seguro contra incendios</strong>
              <span>Contratación obligatoria de póliza contra incendios vigente durante todo el período locado (1 año).</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #f59e0b;">
            <div class="req-check" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border-color: rgba(245, 158, 11, 0.35);">✓</div>
            <div>
              <strong>Tasas Generales</strong>
              <span>El impuesto de Tasas Generales e impuestos municipales queda a cargo exclusivo del inquilino.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Tenés dudas sobre los requisitos o querés coordinar una visita a Castañeda 235?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Alquiler%20de%20la%20Caba%C3%B1a%20en%20Casta%C3%B1eda%20235%20(20%20de%20Junio).%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Inicio</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }
  if (slug === 'casa-quinta-ruben-durero-marcos-paz' || prop.id === 41) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones de alquiler para Casa Quinta en Marcos Paz (Rubén Durero 290) - Ivana Molina Bienes Raíces y Asociados.">
  <title>Requisitos de Alquiler: Casa Quinta en Marcos Paz | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>

      <div class="header-actions-right">
        <a href="../index.html" class="btn btn-secondary btn-sm btn-back-home">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver a la Web</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Contenedor Principal -->
  <main class="req-main-container">

    <!-- Ficha de Encabezado Corporativo de la Inmobiliaria -->
    <div class="requisitos-card glass-panel" style="margin-bottom: 1.5rem; padding: 1.35rem 1.75rem; border-color: rgba(255, 255, 255, 0.15);">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h2 style="font-size: 1.15rem; font-weight: 800; color: #ffffff; margin-bottom: 0.25rem; letter-spacing: 0.02em;">
            IVANA MOLINA & ASOC. BIENES RAÍCES
          </h2>
          <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">
            📍 <strong>Oficina Central:</strong> Manuel Castro 1420, 20 de Junio, La Matanza. • Matrícula 1048 CDMDLM
          </p>
        </div>
        <div style="display: flex; gap: 1.25rem; flex-wrap: wrap; font-size: 0.84rem; color: var(--text-secondary);">
          <div>
            📞 <strong>WhatsApp:</strong> <a href="https://wa.me/541168091223" target="_blank" rel="noopener" style="color: #ffffff; text-decoration: none;">011-6809 1223</a>
          </div>
          <div>
            ✉️ <strong>Contacto:</strong> <a href="mailto:info@molinaivana.com.ar" style="color: #34d399; text-decoration: underline;">info@molinaivana.com.ar</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Hero Banner de la Propiedad -->
    <div class="req-hero-card glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-image-wrap">
          <img src="../assets/imagenes/Marcos Paz/Alquiler/M_PAZ_alquiler/wm_limpia_01_1.webp" alt="Casa Quinta en Alquiler – Marcos Paz" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler</span>
            <span class="card-badge-status status-lista">Excelente Estado</span>
          </div>
        </div>

        <div class="req-hero-info">
          <div class="req-chip-label">
            <span>PLIEGO DE REQUISITOS Y CONDICIONES OFICIALES</span>
          </div>
          <h1 class="req-prop-title">Casa Quinta en Alquiler – Marcos Paz</h1>
          <p class="req-prop-address">📍 Rubén Durero 290 (entre Berni y Toulouse) - Ruta 3 Km 48, Marcos Paz</p>
          
          <div class="req-quick-specs">
            <div class="spec-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="spec-val highlight">ARS $ 900.000</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Plazo de Contrato</span>
              <span class="spec-val">2 Años de Locación</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Ajuste</span>
              <span class="spec-val">Cuatrimestral (IPC)</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Piso Ajuste</span>
              <span class="spec-val">Mínimo 10% cuatrimestral</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Ambientes</span>
              <span class="spec-val">2 Dorms + Altillo Versátil</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Parque y Piscina</span>
              <span class="spec-val">Arbolado + Pileta 4x8 m</span>
            </div>
          </div>

          <div class="req-hero-actions">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20Casa%20Quinta%20en%20Alquiler%20en%20Marcos%20Paz%20(Rub%C3%A9n%20Durero%20290%20-%20%24900.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="../index.html" class="btn btn-secondary">
              Ver en el Catálogo
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido Detallado de Requisitos -->
    <div class="req-content-body">

      <!-- Bloque 1: Condiciones del Contrato -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>Condiciones del Contrato de Locación</h2>
            <p>Pautas y términos oficiales vigentes para el inmueble en Rubén Durero 290.</p>
          </div>
        </div>
        
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Plazo de Contrato: 2 Años</strong>
              <span>Período locativo fijado por 24 meses continuos con destino a vivienda y esparcimiento.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Actualización: Cuatrimestral</strong>
              <span>Ajuste periódico del canon locativo cada 4 (cuatro) meses de contrato.</span>
            </div>
          </div>

          <div class="req-item" style="grid-column: 1 / -1; border-left: 3px solid #10b981;">
            <div class="req-check">✓</div>
            <div>
              <strong>Índice de Ajuste: IPC con Piso Mínimo del 10%</strong>
              <span>El canon se actualizará según la variación acumulada del Índice de Precios al Consumidor (IPC publicado por INDEC), estableciéndose un ajuste mínimo garantizado del 10% cuatrimestral.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 2: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>Garantías Aceptadas</h2>
            <p>El interesado deberá presentar al menos <strong>una (1)</strong> de las siguientes opciones de respaldo:</p>
          </div>
        </div>

        <div class="requisitos-grid">
          <div class="req-item" style="border-left: 3px solid #3b82f6;">
            <div class="req-check" style="background: rgba(59, 130, 246, 0.2); color: #60a5fa; border-color: rgba(59, 130, 246, 0.4);">1</div>
            <div>
              <strong>Opción 1: Recibos de Sueldo</strong>
              <span>Presentación de <strong>3 recibos de sueldo</strong> de garantes con antigüedad laboral comprobable, los cuales deben <strong>duplicar como mínimo</strong> el valor del alquiler mensual ($ 1.800.000 o superior cada uno).</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #10b981;">
            <div class="req-check" style="background: rgba(16, 185, 129, 0.2); color: #34d399; border-color: rgba(16, 185, 129, 0.4);">2</div>
            <div>
              <strong>Opción 2: Garantía Propietaria</strong>
              <span>Título de propiedad de inmueble (escritura) de familiar directo en Provincia de Buenos Aires o CABA, libre de embargos, hipotecas y no afectado a bien de familia. Se solicitarán informes de dominio e inhibición correspondientes.</span>
            </div>
          </div>

          <div class="req-item" style="border-left: 3px solid #8b5cf6;">
            <div class="req-check" style="background: rgba(139, 92, 246, 0.2); color: #a78bfa; border-color: rgba(139, 92, 246, 0.4);">3</div>
            <div>
              <strong>Opción 3: Seguro de Caución</strong>
              <span>Póliza de fianza o caución emitida por compañías avaladas de primera línea (Finaer, Respaldar, Premium Group, Garantía Ya, etc.). Tramitación rápida con acreditación de ingresos.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Liquidación de Ingreso y Gastos -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💵</div>
          <div>
            <h2>Liquidación Estimativa para el Ingreso</h2>
            <p>Valores referenciales calculados para el inicio del contrato:</p>
          </div>
        </div>

        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Adelanto / Ingreso</strong>
              <span>$ 900.000 ARS (correspondiente al primer mes de locación).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Depósito en Garantía</strong>
              <span>$ 900.000 ARS (reintegrable al finalizar el contrato conforme a las cláusulas acordadas y estado del inmueble).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Honorarios Profesionales</strong>
              <span>Honorarios inmobiliarios conforme a la Ley Notarial y Arancelaria Colegiada 10.973.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Gastos Notariales y de Informes</strong>
              <span>Certificación notarial de firmas ante Escribano Público e informes oficiales de dominio e inhibición sobre garantías.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Características del Inmueble -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🏡</div>
          <div>
            <h2>Detalles y Comodidades de la Casa Quinta</h2>
            <p>Superficie desarrollada con excelente luminosidad natural y ventilación cruzada en todos sus ambientes.</p>
          </div>
        </div>

        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Dormitorios y Distribución</strong>
              <span>Dos amplias habitaciones de cómoda distribución con vistas al exterior.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Altillo Versátil</strong>
              <span>Espacio de gran versatilidad apto para múltiples destinos (playroom, estudio de trabajo profesional o baulera).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Cocina Comedor y Galería</strong>
              <span>Cocina comedor integrada de diseño eficiente y funcional, baño completo instalado y amplia galería semicubierta.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Parque y Piscina</strong>
              <span>Parque consolidado y totalmente arbolado, con piscina emplazada de 4x8 metros aprox. lista para su uso y disfrute.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Querés coordinar una visita o consultar el pliego para la Casa Quinta de Marcos Paz?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20Casa%20Quinta%20en%20Alquiler%20en%20Marcos%20Paz%20(Rub%C3%A9n%20Durero%20290%20-%20%24900.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Catálogo</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 CDMDLM • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }
  if (slug === 'casa-de-campo-gorostiaga-20-de-junio-alquiler' || prop.id === 50) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones de alquiler permanente para Casa de Campo con Pileta en Av. José B. Gorostiaga, 20 de Junio - Ivana Molina & Asociados Bienes Raíces.">
  <title>Requisitos de Alquiler: Casa de Campo con Pileta – Gorostiaga (20 de Junio) | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>
      <div class="header-actions">
        <a href="../index.html" class="btn btn-secondary btn-sm">
          <span>← Volver al Catálogo</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="req-main-container">
    
    <!-- Breadcrumb / Etiqueta de Documento Oficial -->
    <div class="req-top-bar">
      <span class="official-badge">🏡 Condiciones de Locación – Vivienda Permanente</span>
      <span class="req-id-tag">Ref. #50 • Matrícula 1048 CDMDLM</span>
    </div>

    <!-- Hero Card de la Propiedad -->
    <section class="req-hero glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-media">
          <img src="../assets/imagenes/20-de-junio/alquiler/Gorostiaga Nuevas Fotos...../Gorostiaga Nuevas Fotos_limpia_26_PORTADA.jpg" alt="Casa de Campo en Alquiler con Pileta – Gorostiaga" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler Permanente</span>
            <span class="card-badge-tipo">Casa de Campo</span>
          </div>
        </div>
        
        <div class="req-hero-info">
          <div class="req-location-pill">
            <span>📍 Av. José B. Gorostiaga, 20 de Junio – La Matanza</span>
          </div>
          <h1 class="req-prop-title">Casa de Campo con Pileta – 20 de Junio</h1>
          
          <div class="req-price-row">
            <div class="req-price-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="req-price-val">ARS $ 1.300.000</span>
            </div>
            <div class="req-specs-mini">
              <div class="mini-spec">
                <span class="mini-spec-label">Terreno</span>
                <span class="mini-spec-val">5.000 m²</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Dormitorios</span>
                <span class="mini-spec-val">3</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Plazo</span>
                <span class="mini-spec-val">2 Años</span>
              </div>
            </div>
          </div>

          <p class="req-hero-desc">
            Excelente casa de campo en un entorno natural único, sobre un amplio terreno de 5.000 m² con añosa arboleda, cerco perimetral, piscina tipo tanque australiano de 6 metros de diámetro, parrilla, horno de barro y hogar a leña. Ideal para vivienda permanente.
          </p>

          <div class="req-cta-group">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20Casa%20de%20Campo%20en%20Alquiler%20en%20Av.%20Jos%C3%A9%20B.%20Gorostiaga%20(20%20de%20Junio%20-%20%241.300.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <span>💬 Consultar por WhatsApp</span>
            </a>
            <button onclick="window.print()" class="btn btn-secondary">
              <span>🖨️ Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Secciones de Requisitos Específicos -->
    <div class="req-sections-wrapper">
      
      <!-- Bloque 1: Condiciones de Locación y Liquidación de Ingreso -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>1. Condiciones de Locación y Requisitos de Ingreso</h2>
            <p>Liquidación detallada para la suscripción del contrato de vivienda permanente.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Destino y Plazo del Contrato</strong>
              <span>Vivienda permanente • Duración de 2 años.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Primer Mes de Alquiler</strong>
              <span>$ 1.300.000 (valor mensual inicial).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Depósito en Garantía</strong>
              <span>$ 1.300.000 (equivalente a un mes de alquiler).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Honorarios Inmobiliarios</strong>
              <span>$ 1.300.000 (+ gastos administrativos adicionales, si correspondieran).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Total de Ingreso Estimado</strong>
              <span>$ 3.900.000 más gastos administrativos, si los hubiese.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Actualización del Alquiler</strong>
              <span>Actualización semestral mediante índice IPC, contemplando un mínimo del 12 %, según las condiciones contractuales acordadas.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque Destacado: Actualización del Alquiler -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📈</div>
          <div>
            <h2>Actualización del Alquiler</h2>
            <p>Modalidad de ajuste pactada para la vigencia del contrato.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item" style="grid-column: 1 / -1;">
            <div class="req-check">✓</div>
            <div>
              <strong>ACTUALIZACIÓN DEL ALQUILER:</strong>
              <span>Actualización semestral mediante índice IPC, contemplando un mínimo del 12 %, según las condiciones contractuales acordadas.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 2: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>2. Garantías Aceptadas (Presentar una de las siguientes)</h2>
            <p>Opciones válidas para respaldar el cumplimiento del contrato de locación.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>Recibos de Sueldo</h3>
            </div>
            <p>Tres recibos de sueldo que, en conjunto, superen el valor mensual del alquiler.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Inmueble de respaldo con documentación en regla (copia de escritura, DNI de titulares e informes registrales).</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 3</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de caución aprobada por compañía aseguradora habilitada.</p>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Características y Servicios -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🌿</div>
          <div>
            <h2>3. Detalle del Inmueble y Servicios</h2>
            <p>Comodidades interiores, parque exterior e instalaciones disponibles.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Exterior y Parque (5.000 m²)</strong>
              <span>Terreno parquizado con añosa arboleda, cerco perimetral de alambre de cinco hilos y acceso por calle de tierra mejorada con tranquera.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Recreación y Pileta</strong>
              <span>Piscina tipo tanque australiano de aprox. 6 metros de diámetro, parrilla y horno de barro.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Distribución Interior</strong>
              <span>Hall de entrada, amplia cocina-comedor integrada con hogar a leña, 3 dormitorios cómodos y luminosos, y 1 baño amplio y funcional.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Servicios e Instalaciones</strong>
              <span>Gas envasado, medidor de energía eléctrica individual, termotanque eléctrico y hogar a leña.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Querés coordinar una visita a la Casa de Campo en Av. Gorostiaga?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20Casa%20de%20Campo%20en%20Alquiler%20en%20Av.%20Jos%C3%A9%20B.%20Gorostiaga%20(20%20de%20Junio%20-%20%241.300.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Catálogo</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 CDMDLM • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }
  if (slug === 'local-comercial-av-otero-2294-pontevedra-alquiler' || prop.id === 52) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones de alquiler comercial para Local en Av. Otero 2294, Pontevedra, Merlo - Ivana Molina & Asociados Bienes Raíces.">
  <title>Requisitos de Alquiler: Local Comercial Av. Otero 2294 – Pontevedra | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>
      <div class="header-actions">
        <a href="../index.html" class="btn btn-secondary btn-sm">
          <span>← Volver al Catálogo</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="req-main-container">
    
    <!-- Breadcrumb / Etiqueta de Documento Oficial -->
    <div class="req-top-bar">
      <span class="official-badge">🏪 Condiciones de Locación – Exclusivamente Comercial / Profesional</span>
      <span class="req-id-tag">Ref. #52 • Matrícula 1048 CDMDLM</span>
    </div>

    <!-- Hero Card de la Propiedad -->
    <section class="req-hero glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-media">
          <img src="../assets/imagenes/pontevedra/Alquiler/AV--Otero/wm_limpia_11_PORTADA_.jpg" alt="Local Comercial en Alquiler – Av. Otero 2294, Pontevedra" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler Comercial</span>
            <span class="card-badge-tipo">Local Comercial</span>
          </div>
        </div>
        
        <div class="req-hero-info">
          <div class="req-location-pill">
            <span>📍 Avenida Otero 2294, Pontevedra – Partido de Merlo</span>
          </div>
          <h1 class="req-prop-title">Local Comercial en Alquiler – Av. Otero 2294</h1>
          
          <div class="req-price-row">
            <div class="req-price-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="req-price-val">ARS $ 700.000</span>
            </div>
            <div class="req-specs-mini">
              <div class="mini-spec">
                <span class="mini-spec-label">Salón</span>
                <span class="mini-spec-val">5 x 7 m</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Plazo</span>
                <span class="mini-spec-val">24 Meses</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Ajuste</span>
                <span class="mini-spec-val">IPC Cuatr.</span>
              </div>
            </div>
          </div>

          <p class="req-hero-desc">
            Excelente oportunidad comercial sobre avenida de alto tránsito y gran visibilidad. Salón principal de aprox. 5 x 7 metros, cuarto de guardado / depósito y baño. Listo para adaptar a diversos rubros comerciales o profesionales.
          </p>

          <div class="req-cta-group">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Local%20Comercial%20en%20Alquiler%20en%20Av.%20Otero%202294%20(Pontevedra%20-%20%24700.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <span>💬 Consultar por WhatsApp</span>
            </a>
            <button onclick="window.print()" class="btn btn-secondary">
              <span>🖨️ Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Secciones de Requisitos Específicos -->
    <div class="req-sections-wrapper">
      
      <!-- Bloque 1: Condiciones de Contratación -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>1. Condiciones de Contratación</h2>
            <p>Pautas contractuales y modalidad de actualización del alquiler comercial.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Valor Mensual</strong>
              <span>$ 700.000 mensuales.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Plazo del Contrato</strong>
              <span>24 meses (2 años).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Destino</strong>
              <span>Exclusivamente comercial / profesional.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Actualización del Alquiler</strong>
              <span>Cuatrimestral por Índice de Precios al Consumidor (IPC), con un incremento mínimo del 10 %.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 2: Requisitos de Ingreso y Seguros -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>2. Requisitos de Ingreso y Documentación</h2>
            <p>Conceptos y trámites requeridos para la firma del contrato.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Adelanto y Depósito</strong>
              <span>Mes de adelanto ($ 700.000) y mes de depósito en garantía ($ 700.000).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Honorarios Inmobiliarios</strong>
              <span>Honorarios profesionales inmobiliarios correspondientes a la operación.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Informes y Certificación</strong>
              <span>Informes crediticios/registrales y certificación de firmas en escribanía.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Seguros Obligatorios</strong>
              <span>Seguro contra incendios y seguro de responsabilidad civil vigentes.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>3. Garantías Aceptadas (Presentar una de las siguientes)</h2>
            <p>Opciones válidas para respaldar el cumplimiento del contrato comercial.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Inmueble de respaldo con documentación en regla e informes registrales vigentes.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de caución comercial aprobada por compañía aseguradora habilitada.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 3</span>
              <h3>3 Recibos de Sueldo</h3>
            </div>
            <p>Tres recibos de sueldo que dupliquen como mínimo el valor del alquiler mensual.</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Características del Inmueble -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🏪</div>
          <div>
            <h2>4. Características del Local</h2>
            <p>Distribución y ubicación estratégica en Pontevedra, Partido de Merlo.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Salón Principal</strong>
              <span>Aproximadamente 5 x 7 metros, listo para adaptar a diversos rubros.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Depósito y Sanitario</strong>
              <span>Cuarto de guardado / depósito y baño completo instalado.</span>
            </div>
          </div>

          <div class="req-item" style="grid-column: 1 / -1;">
            <div class="req-check">✓</div>
            <div>
              <strong>Ubicación de Alto Tránsito</strong>
              <span>Sobre Avenida Otero 2294, Pontevedra, Partido de Merlo, con gran visibilidad comercial.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Querés coordinar una visita al Local Comercial en Av. Otero 2294?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Local%20Comercial%20en%20Alquiler%20en%20Av.%20Otero%202294%20(Pontevedra%20-%20%24700.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Catálogo</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 CDMDLM • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }
  if (slug === 'depto-2-ambientes-amoblado-canning-center-alquiler' || prop.id === 51) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones reales de alquiler para Departamento 2 Ambientes Amoblado en Canning Center - Ivana Molina & Asociados Bienes Raíces.">
  <title>Requisitos de Alquiler: Departamento 2 Ambientes Amoblado – Canning Center | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>
      <div class="header-actions">
        <a href="../index.html" class="btn btn-secondary btn-sm">
          <span>← Volver al Catálogo</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="req-main-container">
    
    <!-- Breadcrumb / Etiqueta de Documento Oficial -->
    <div class="req-top-bar">
      <span class="official-badge">🏢 Condiciones de Locación – Vivienda Única Permanente</span>
      <span class="req-id-tag">Ref. #51 • Matrícula 1048 CDMDLM</span>
    </div>

    <!-- Hero Card de la Propiedad -->
    <section class="req-hero glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-media">
          <img src="../assets/imagenes/Canning/Alquiler/Canning/wm_limpia_01_1.jpg" alt="Departamento 2 Ambientes Amoblado – Canning Center" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler Permanente</span>
            <span class="card-badge-tipo">Departamento Amoblado</span>
          </div>
        </div>
        
        <div class="req-hero-info">
          <div class="req-location-pill">
            <span>📍 Canning Center, Canning – Buenos Aires</span>
          </div>
          <h1 class="req-prop-title">Departamento 2 Ambientes Amoblado – Canning Center</h1>
          
          <div class="req-price-row">
            <div class="req-price-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="req-price-val">ARS $ 1.300.000</span>
            </div>
            <div class="req-specs-mini">
              <div class="mini-spec">
                <span class="mini-spec-label">Plazo</span>
                <span class="mini-spec-val">12 Meses</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Ajuste</span>
                <span class="mini-spec-val">IPC Trim.</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Ingreso</span>
                <span class="mini-spec-val">3 Meses</span>
              </div>
            </div>
          </div>

          <p class="req-hero-desc">
            Moderno departamento de 2 ambientes totalmente amoblado y equipado en Canning Center, con cochera, baulera, balcón semicubierto con conexión para parrilla a gas, seguridad permanente, piscina climatizada, solárium y SUM.
          </p>

          <div class="req-cta-group">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Departamento%202%20Ambientes%20Amoblado%20en%20Canning%20Center%20(%241.300.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <span>💬 Consultar por WhatsApp</span>
            </a>
            <button onclick="window.print()" class="btn btn-secondary">
              <span>🖨️ Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Secciones de Requisitos Específicos -->
    <div class="req-sections-wrapper">
      
      <!-- Bloque 1: Condiciones de Contratación y Gastos Mensuales -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>1. Condiciones de Contratación y Gastos Mensuales</h2>
            <p>Destino, plazo, actualización del canon locativo y gastos a cargo de cada parte.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Destino</strong>
              <span>Vivienda única, unifamiliar y de ocupación permanente.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Plazo</strong>
              <span>12 meses.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Actualización</strong>
              <span>Trimestral por índice IPC (INDEC) con un piso mínimo obligatorio del 10%.</span>
            </div>
          </div>

          <div class="req-item" style="grid-column: 1 / -1;">
            <div class="req-check">✓</div>
            <div>
              <strong>Gastos Mensuales a Cargo del Inquilino</strong>
              <span>Expensas comunes ordinarias, energía eléctrica (EDESUR), gas, Tasas Generales Municipales y el 5% mensual de honorarios de administración inmobiliaria. (El impuesto inmobiliario ARBA queda a cargo de la parte propietaria).</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 2: Montos para Ingresar (3 meses) -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>2. Montos para Ingresar (3 meses)</h2>
            <p>Conceptos requeridos al momento de la firma del contrato de locación.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Alquiler por Adelantado</strong>
              <span>1 mes de alquiler por adelantado ($ 1.300.000).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Depósito en Garantía</strong>
              <span>1 mes de depósito en garantía ($ 1.300.000).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Honorarios Inmobiliarios</strong>
              <span>1 mes de honorarios profesionales inmobiliarios ($ 1.300.000).</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>3. Garantías Aceptadas (a elección del interesado)</h2>
            <p>Opciones válidas para respaldar el cumplimiento del contrato.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Título de propiedad inmueble (sujeto a aprobación) + informes de dominio e inhibición vigentes.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de compañía aseguradora de primera línea aceptada por la parte locadora (cubriendo alquileres, expensas, servicios y eventual desalojo).</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Documentación, Informes y Gastos de Firma -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📄</div>
          <div>
            <h2>4. Documentación, Informes y Gastos de Firma</h2>
            <p>Requisitos documentales, certificaciones, seguros y normas del complejo.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Identidad e Ingresos</strong>
              <span>DNI y constancia de CUIL/CUIT del locatario (y del garante en caso de garantía propietaria) + demostración de ingresos comprobables (recibos de sueldo o certificación contable).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Antecedentes</strong>
              <span>Certificación de Antecedentes Penales del locatario.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Informes Comerciales y Registrales</strong>
              <span>Informes crediticios/financieros del solicitante y del garante, más los informes de dominio e inhibición correspondientes en caso de presentar garantía propietaria (gastos a cargo del interesado).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Certificación</strong>
              <span>Certificación de firmas ante escribanía.</span>
            </div>
          </div>

          <div class="req-item" style="grid-column: 1 / -1;">
            <div class="req-check">✓</div>
            <div>
              <strong>Seguros y Normas del Consorcio</strong>
              <span>Contratación obligatoria de seguro contra incendio y responsabilidad civil/daños a terceros endosado a favor de la propietaria durante toda la vigencia del contrato. Registro de identidad/rostro y patente vehicular ante la administración del complejo y prohibición de efectuar perforaciones en paredes o aberturas.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Querés coordinar una visita al Departamento en Canning Center?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Departamento%202%20Ambientes%20Amoblado%20en%20Canning%20Center%20(%241.300.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Catálogo</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 CDMDLM • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }
  if (slug === 'local-comercial-de-los-franceses-4391-pontevedra-alquiler' || prop.id === 53) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones de alquiler comercial para Local a Estrenar en De los Franceses 4391, Pontevedra, Merlo - Ivana Molina & Asociados Bienes Raíces.">
  <title>Requisitos de Alquiler: Local Comercial De los Franceses 4391 – Pontevedra | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>
      <div class="header-actions">
        <a href="../index.html" class="btn btn-secondary btn-sm">
          <span>← Volver al Catálogo</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="req-main-container">
    
    <!-- Breadcrumb / Etiqueta de Documento Oficial -->
    <div class="req-top-bar">
      <span class="official-badge">🏪 Condiciones de Locación – Local Comercial a Estrenar</span>
      <span class="req-id-tag">Ref. #53 • Matrícula 1048 CDMDLM</span>
    </div>

    <!-- Hero Card de la Propiedad -->
    <section class="req-hero glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-media">
          <img src="../assets/imagenes/pontevedra/Alquiler/DeLosFranceses../wm_limpia_01_numero6.jpg" alt="Local Comercial a Estrenar – De los Franceses 4391, Pontevedra" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler Comercial</span>
            <span class="card-badge-tipo">A Estrenar</span>
          </div>
        </div>
        
        <div class="req-hero-info">
          <div class="req-location-pill">
            <span>📍 De los Franceses 4391, Pontevedra – Partido de Merlo</span>
          </div>
          <h1 class="req-prop-title">Local Comercial a Estrenar – De los Franceses 4391</h1>
          
          <div class="req-price-row">
            <div class="req-price-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="req-price-val">ARS $ 550.000</span>
            </div>
            <div class="req-specs-mini">
              <div class="mini-spec">
                <span class="mini-spec-label">Superficie</span>
                <span class="mini-spec-val">32 m² (4x8)</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Contrato</span>
                <span class="mini-spec-val">2 Años</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Aumento</span>
                <span class="mini-spec-val">IPC Cuatr.</span>
              </div>
            </div>
          </div>

          <p class="req-hero-desc">
            Local comercial a estrenar de 32 m² aprox. (4 m de frente x 8 m de fondo), salón principal de planta libre amplio y luminoso con 1 baño completo instalado. Listo para iniciar actividades comerciales o profesionales sin necesidad de refacciones previas.
          </p>

          <div class="req-cta-group">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Local%20Comercial%20a%20Estrenar%20en%20De%20los%20Franceses%204391%20(Pontevedra%20-%20%24550.000).%20Me%20gustar%C3%ADa%20informar%20mi%20rubro%20y%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <span>💬 Consultar por WhatsApp</span>
            </a>
            <button onclick="window.print()" class="btn btn-secondary">
              <span>🖨️ Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Secciones de Requisitos Específicos -->
    <div class="req-sections-wrapper">
      
      <!-- Bloque 1: Condiciones y Aumento -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>1. Condiciones del Contrato y Actualización</h2>
            <p>Pautas contractuales, rubro y modalidad de aumento del alquiler.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Plazo del Contrato</strong>
              <span>Contrato por dos años (24 meses).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Destino / Rubro</strong>
              <span>Informar el rubro comercial o profesional al momento de la consulta.</span>
            </div>
          </div>

          <div class="req-item" style="grid-column: 1 / -1;">
            <div class="req-check">✓</div>
            <div>
              <strong>Aumento / Actualización</strong>
              <span>Cuatrimestral regido por índice IPC con un mínimo del 10 %.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 2: Requisitos de Ingreso -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>2. Requisitos de Ingreso</h2>
            <p>Conceptos requeridos para la suscripción del contrato de locación.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Ingreso</strong>
              <span>$ 550.000 (primer mes de alquiler).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Depósito</strong>
              <span>$ 550.000 (depósito en garantía).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Honorarios Inmobiliarios</strong>
              <span>$ 550.000 (honorarios profesionales inmobiliarios).</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>3. Garantías Aceptadas (Presentar una de las siguientes)</h2>
            <p>Opciones válidas para respaldar el cumplimiento del contrato comercial.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>3 Recibos de Sueldo</h3>
            </div>
            <p>3 recibos de sueldo que dupliquen mínimamente el valor del alquiler. El pedido de informes crediticios queda a cargo del inquilino.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Si el inmueble en garantía es vivienda familiar, queda a cargo del inquilino el gasto del acta notarial de inembargabilidad e inejecutabilidad de la vivienda (Ley N° 15.638).</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 3</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de seguro de caución aprobada por compañía aseguradora habilitada.</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Características del Inmueble -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🏪</div>
          <div>
            <h2>4. Características Principales del Local</h2>
            <p>Distribución, medidas y estado del inmueble en Pontevedra.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Superficie y Medidas</strong>
              <span>32 m² aproximados — 4 metros de frente por 8 metros de fondo (aprox.).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Estado y Distribución</strong>
              <span>A estrenar (sin uso previo). Salón principal de planta libre, amplio y luminoso.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Sanitarios</strong>
              <span>1 baño completo instalado.</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Querés coordinar una visita al Local de De los Franceses 4391?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20el%20Local%20Comercial%20a%20Estrenar%20en%20De%20los%20Franceses%204391%20(Pontevedra%20-%20%24550.000).%20Me%20gustar%C3%ADa%20informar%20mi%20rubro%20y%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Catálogo</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 CDMDLM • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }
  if (slug === 'casa-de-la-amistad-pontevedra-alquiler' || prop.id === 55) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones de alquiler para Casa en De la Amistad (entre Del Perú y De la Virgen), Pontevedra - Ivana Molina & Asociados Bienes Raíces.">
  <title>Requisitos de Alquiler: Casa en De la Amistad – Pontevedra | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raíces" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>
      <div class="header-actions">
        <a href="../index.html" class="btn btn-secondary btn-sm">
          <span>← Volver al Catálogo</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="req-main-container">
    
    <!-- Breadcrumb / Etiqueta de Documento Oficial -->
    <div class="req-top-bar">
      <span class="official-badge">🏡 Condiciones de Locación – Vivienda Permanente</span>
      <span class="req-id-tag">Ref. #55 • Matrícula 1048 CDMDLM</span>
    </div>

    <!-- Hero Card de la Propiedad -->
    <section class="req-hero glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-media">
          <img src="../assets/imagenes/pontevedra/Alquiler/DelaAMistad...../wm_limpia_01_1.jpg" alt="Casa en Alquiler – De la Amistad, Pontevedra" class="req-hero-img">
          <div class="req-hero-badges">
            <span class="card-badge-operacion op-alquiler">Alquiler</span>
            <span class="card-badge-tipo">Casa 3 Dormitorios</span>
          </div>
        </div>
        
        <div class="req-hero-info">
          <div class="req-location-pill">
            <span>📍 De la Amistad (entre Del Perú y De la Virgen), Pontevedra</span>
          </div>
          <h1 class="req-prop-title">Casa en Alquiler – De la Amistad (Pontevedra)</h1>
          
          <div class="req-price-row">
            <div class="req-price-box">
              <span class="spec-label">Alquiler Mensual</span>
              <span class="req-price-val">ARS $ 1.000.000</span>
            </div>
            <div class="req-specs-mini">
              <div class="mini-spec">
                <span class="mini-spec-label">Dormitorios</span>
                <span class="mini-spec-val">3</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Plazo</span>
                <span class="mini-spec-val">24 Meses</span>
              </div>
              <div class="mini-spec">
                <span class="mini-spec-label">Ajuste</span>
                <span class="mini-spec-val">IPC Cuatr.</span>
              </div>
            </div>
          </div>

          <p class="req-hero-desc">
            Amplio living comedor integrado a la cocina, 3 dormitorios (uno adaptable desde estudio), 1 baño completo, lavadero independiente, espacio techado para vehículo, patio trasero y cuarto de guardado tipo monoambiente al fondo.
          </p>

          <div class="req-cta-group">
            <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20Casa%20en%20Alquiler%20en%20calle%20De%20la%20Amistad%20(Pontevedra%20-%20%241.000.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <span>💬 Consultar por WhatsApp</span>
            </a>
            <button onclick="window.print()" class="btn btn-secondary">
              <span>🖨️ Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Secciones de Requisitos Específicos -->
    <div class="req-sections-wrapper">
      
      <!-- Bloque 1: Condiciones y Actualización -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📋</div>
          <div>
            <h2>1. Plazo y Actualización del Contrato</h2>
            <p>Condiciones pactadas para la vigencia de la locación.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Plazo</strong>
              <span>24 meses (2 años).</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Actualización</strong>
              <span>Indexación cuatrimestral regida por IPC con un piso mínimo del 10 %.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 2: Montos Iniciales para el Ingreso -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">💰</div>
          <div>
            <h2>2. Montos Iniciales para el Ingreso</h2>
            <p>Liquidación detallada para la suscripción del contrato.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Alquiler por Adelantado</strong>
              <span>$ 1.000.000</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Depósito en Garantía</strong>
              <span>$ 1.000.000</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Mes de Honorarios Inmobiliarios</strong>
              <span>$ 1.000.000</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Gastos Administrativos</strong>
              <span>Más gastos administrativos de pedidos de informes.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bloque 3: Garantías Aceptadas -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">🛡️</div>
          <div>
            <h2>3. Garantía (se debe presentar una de estas tres opciones)</h2>
            <p>Opciones válidas para respaldar el cumplimiento del contrato de locación.</p>
          </div>
        </div>
        <div class="garantias-list">
          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 1</span>
              <h3>3 Recibos de Sueldo</h3>
            </div>
            <p>3 recibos de sueldo que dupliquen como mínimo el valor del alquiler ($ 2.000.000 o más cada uno).</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 2</span>
              <h3>Seguro de Caución</h3>
            </div>
            <p>Póliza de seguro de caución aprobada por compañía aseguradora habilitada.</p>
          </div>

          <div class="garantia-box">
            <div class="garantia-header">
              <span class="garantia-tag">Opción 3</span>
              <h3>Garantía Propietaria</h3>
            </div>
            <p>Inmueble de respaldo con documentación en regla e informes registrales vigentes.</p>
          </div>
        </div>
      </div>

      <!-- Bloque 4: Requisitos Adicionales -->
      <div class="requisitos-card glass-panel">
        <div class="card-section-header">
          <div class="badge-icon">📄</div>
          <div>
            <h2>4. Requisitos Adicionales</h2>
            <p>Seguros e impuestos a cargo del locatario.</p>
          </div>
        </div>
        <div class="requisitos-grid">
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Seguro contra Incendios</strong>
              <span>Seguro contra incendios vigente sobre la propiedad al momento de la firma.</span>
            </div>
          </div>

          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Impuestos y Servicios</strong>
              <span>Uno de los impuestos de la propiedad queda a cargo del locatario (junto con los servicios que consuma).</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Querés coordinar una visita a la Casa en De la Amistad?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="https://wa.me/541168091223?text=%C2%A1Hola%20Ivana!%20Estuve%20viendo%20los%20requisitos%20para%20la%20Casa%20en%20Alquiler%20en%20calle%20De%20la%20Amistad%20(Pontevedra%20-%20%241.000.000).%20Me%20gustar%C3%ADa%20coordinar%20una%20visita." target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Catálogo</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 CDMDLM • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>`;
  }

  const isAlquiler = (prop.operacion || '').toLowerCase() === 'alquiler';
  const isAptoCredito = Boolean(prop.apto_credito);
  const mainImage = (prop.imagenes && prop.imagenes.length > 0) ? prop.imagenes[0] : '';
  const priceFormatted = prop.precio > 0 ? `${prop.moneda || 'USD'} ${prop.precio.toLocaleString()}` : 'Consultar';
  
  // WPP link preconfigurado
  const wppMessage = encodeURIComponent(
    `¡Hola Ivana! Estuve viendo los requisitos para la propiedad "${prop.nombre}" (${prop.direccion || prop.ubicacion}). Me gustaría recibir más información para coordinar el siguiente paso.`
  );
  const wppUrl = `https://wa.me/541168091223?text=${wppMessage}`;

  let parsedSectionsHtml = '';

  if (pdfContent && pdfContent.trim().length > 30) {
    // Si hay contenido extraído de PDF real, lo estructuramos
    const lines = pdfContent.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const formattedBlocks = [];
    let currentBlock = [];

    lines.forEach(line => {
      if (line.endsWith(':') || line.toUpperCase() === line && line.length < 50) {
        if (currentBlock.length > 0) {
          formattedBlocks.push(currentBlock.join('\n'));
          currentBlock = [];
        }
        formattedBlocks.push(`### ${line}`);
      } else {
        currentBlock.push(line);
      }
    });
    if (currentBlock.length > 0) formattedBlocks.push(currentBlock.join('\n'));

    parsedSectionsHtml = `
      <div class="requisitos-card glass-panel" style="margin-bottom: 2rem;">
        <div class="card-section-header">
          <div class="badge-icon">📄</div>
          <div>
            <h2>Condiciones Extraídas del Documento Oficial</h2>
            <p>Información detallada según la documentación vigente del inmueble.</p>
          </div>
        </div>
        <div class="pdf-extracted-content">
          ${formattedBlocks.map(b => {
            if (b.startsWith('### ')) {
              return `<h3 class="extracted-title">${b.replace('### ', '')}</h3>`;
            }
            return `<p class="extracted-paragraph">${b.replace(/\n/g, '<br>')}</p>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  // Secciones estándar profesionales y estructuradas según tipo de operación
  const defaultSectionsHtml = isAlquiler ? `
    <!-- ALQUILER: Bloque 1 - Documentación Personal y Laboral -->
    <div class="requisitos-card glass-panel">
      <div class="card-section-header">
        <div class="badge-icon">👤</div>
        <div>
          <h2>1. Documentación del Inquilino / Locatario</h2>
          <p>Requisitos personales y acreditación de solvencia para iniciar la solicitud.</p>
        </div>
      </div>
      <div class="requisitos-grid">
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Documento Nacional de Identidad (DNI)</strong>
            <span>Copia frente y dorso de los titulares que habitarán el inmueble.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Constancia de Ingresos Comprobables</strong>
            <span>Últimos 3 recibos de sueldo (relación de dependencia) o últimos 6 pagos de Monotributo/Autónomos con certificación de ingresos contable.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Relación Ingreso / Canon Locativo</strong>
            <span>Los ingresos netos demostrables deben triplicar aproximadamente el valor del alquiler mensual.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Constancia de CUIT / CUIL y Veraz</strong>
            <span>Informe crediticio limpio sin antecedentes desfavorables en centrales de deudores.</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ALQUILER: Bloque 2 - Garantías Aceptadas -->
    <div class="requisitos-card glass-panel">
      <div class="card-section-header">
        <div class="badge-icon">🛡️</div>
        <div>
          <h2>2. Garantías Aceptadas (Presentar una de las siguientes)</h2>
          <p>Opciones válidas para respaldar el cumplimiento del contrato de locación.</p>
        </div>
      </div>
      <div class="garantias-list">
        <div class="garantia-box">
          <div class="garantia-header">
            <span class="garantia-tag">Opción 1</span>
            <h3>Garantía Propietaria</h3>
          </div>
          <p>Inmueble de familiar directo (preferentemente en PBA o CABA). No debe encontrarse como bien de familia, embargado ni con gravámenes.</p>
          <ul class="garantia-sublist">
            <li>Copia de escritura de dominio y DNI de los titulares propietarios.</li>
            <li>Informe de dominio e inhibición emitido por el Registro de la Propiedad Inmueble.</li>
          </ul>
        </div>

        <div class="garantia-box">
          <div class="garantia-header">
            <span class="garantia-tag">Opción 2</span>
            <h3>Seguro de Caución / Fianza</h3>
          </div>
          <p>Póliza aprobada por compañías de primer nivel (Finaer, Premium Group, Respaldar, Garantía Ya).</p>
          <ul class="garantia-sublist">
            <li>Aprobación rápida en 24 a 48 hs.</li>
            <li>Trámite 100% digital respaldado por la aseguradora.</li>
          </ul>
        </div>

        <div class="garantia-box">
          <div class="garantia-header">
            <span class="garantia-tag">Opción 3</span>
            <h3>Recibos de Sueldo / Garantes Solidarios</h3>
          </div>
          <p>Presentación de 2 o 3 garantes con recibos de sueldo con antigüedad mínima de 2 años en relación de dependencia.</p>
        </div>
      </div>
    </div>

    <!-- ALQUILER: Bloque 3 - Condiciones Económicas de Ingreso -->
    <div class="requisitos-card glass-panel">
      <div class="card-section-header">
        <div class="badge-icon">💰</div>
        <div>
          <h2>3. Condiciones Económicas y Liquidación de Ingreso</h2>
          <p>Conceptos requeridos para la suscripción del contrato de locación.</p>
        </div>
      </div>
      <div class="requisitos-grid">
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Mes de Alquiler Adelantado</strong>
            <span>Correspondiente al primer mes de vigencia del contrato (${priceFormatted}).</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Mes de Depósito en Garantía</strong>
            <span>Equivalente a un mes de alquiler, reintegrable al finalizar el contrato en la misma moneda pactada.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Honorarios Profesionales Inmobiliarios</strong>
            <span>Conforme a la normativa arancelaria de corretaje inmobiliario (Colegio de Martilleros de La Matanza).</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Gastos Administrativos e Informes</strong>
            <span>Sellado de ley, certificación notarial de firmas y pedido de informes de dominio e inhibición.</span>
          </div>
        </div>
      </div>
    </div>
  ` : `
    <!-- VENTA: Bloque 1 - Condiciones de Compra y Estado de Dominio -->
    <div class="requisitos-card glass-panel">
      <div class="card-section-header">
        <div class="badge-icon">🏡</div>
        <div>
          <h2>1. Condiciones Generales y Estado del Inmueble</h2>
          <p>Pautas operativas para la adquisición de la propiedad.</p>
        </div>
      </div>
      <div class="requisitos-grid">
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Valor de Publicación</strong>
            <span>${priceFormatted} (${prop.moneda || 'USD'}). Consultar por facilidades o permutas.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Situación Dominial y Escrituración</strong>
            <span>Inmueble con título perfecto, documentación e impuestos listos para escriturar.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>${isAptoCredito ? 'Apto Crédito Bancario Hipotecario' : 'Venta Directa / Contado'}</strong>
            <span>${isAptoCredito 
              ? 'Inmueble calificado y apto para ser financiado con créditos hipotecarios bancarios (UVA / Tradicionales). Planos y escrituras en regla.' 
              : 'Operación directa por boleto y escritura traslativa de dominio. No sujeta a crédito bancario.'}</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Destinos de Uso Habilitados</strong>
            <span>${(prop.destinos && prop.destinos.length > 0) ? prop.destinos.join(', ') : 'Vivienda / Inversión'}.</span>
          </div>
        </div>
      </div>
    </div>

    <!-- VENTA: Bloque 2 - Documentación Requerida del Comprador -->
    <div class="requisitos-card glass-panel">
      <div class="card-section-header">
        <div class="badge-icon">📋</div>
        <div>
          <h2>2. Documentación Requerida para la Compraventa</h2>
          <p>Requisitos formales para la confección de la Reserva y Boleto / Escritura.</p>
        </div>
      </div>
      <div class="requisitos-grid">
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Identificación del Comprador</strong>
            <span>DNI original y copia de todos los titulares compradores y cónyuges en caso de corresponder.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Constancia de CUIT / CUIL y Estado Civil</strong>
            <span>Información tributaria y datos del cónyuge / régimen patrimonial.</span>
          </div>
        </div>
        <div class="req-item">
          <div class="req-check">✓</div>
          <div>
            <strong>Declaración de Origen Lícito de Fondos (UIF)</strong>
            <span>Conforme a la normativa de prevención de lavado de activos de la Unidad de Información Financiera.</span>
          </div>
        </div>
        ${isAptoCredito ? `
          <div class="req-item">
            <div class="req-check">✓</div>
            <div>
              <strong>Pre-aprobación del Crédito Hipotecario</strong>
              <span>Certificado de calificación crediticia o pre-acuerdo de la entidad bancaria interviniente.</span>
            </div>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- VENTA: Bloque 3 - Pasos de la Operación y Gastos -->
    <div class="requisitos-card glass-panel">
      <div class="card-section-header">
        <div class="badge-icon">📝</div>
        <div>
          <h2>3. Etapas de la Operación y Gastos de Escritura</h2>
          <p>Cronograma de pasos formales hasta la entrega de posesión.</p>
        </div>
      </div>
      <div class="pasos-timeline">
        <div class="paso-row">
          <div class="paso-num">01</div>
          <div class="paso-body">
            <strong>Reserva Ad-Referéndum</strong>
            <p>Se formaliza la oferta de compra y se retira temporalmente la propiedad de la comercialización mientras el propietario evalúa la propuesta.</p>
          </div>
        </div>
        <div class="paso-row">
          <div class="paso-num">02</div>
          <div class="paso-body">
            <strong>Boleto de Compraventa / Refuerzo (Optativo o Directo a Escritura)</strong>
            <p>Redacción contractual con intervención notarial donde se pactan plazos definitivos y saldo de precio.</p>
          </div>
        </div>
        <div class="paso-row">
          <div class="paso-num">03</div>
          <div class="paso-body">
            <strong>Escritura Traslativa de Dominio y Posesión</strong>
            <p>Firma ante Escribano Público designado por la parte compradora, cancelación del saldo y entrega inmediata de llaves.</p>
          </div>
        </div>
      </div>
      <div class="gastos-note">
        <strong>Gastos de Ley:</strong> Los gastos de escrituración se distribuyen conforme a los usos y costumbres notariales (comprador abona aranceles de inscripción y honorarios de su escribano; vendedor abona certificados e ITI/Ganancias e impuestos devengados hasta la posesión). Honorarios inmobiliarios conforme a ley 10.973.
      </div>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Requisitos y condiciones para ${prop.nombre} - Ivana Molina Bienes Raíces y Asociados.">
  <title>Requisitos: ${prop.nombre} | Ivana Molina Bienes Raíces</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="shortcut icon" type="image/png" href="../assets/logo-favicon-.png">
  <link rel="apple-touch-icon" href="../assets/logo-favicon-.png">

  <!-- Estilos base y de requisitos -->
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="requisitos.css">
</head>
<body class="requisitos-page">

  <!-- Aurora Mesh Background -->
  <div class="aurora-bg">
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
  </div>

  <!-- Header Barra Superior -->
  <header class="app-header">
    <div class="header-container">
      <a href="../index.html" class="brand" title="Volver al Inicio">
        <img src="../assets/logo-favicon-.png" alt="Ivana Molina Bienes Raices" class="header-logo">
        <div class="brand-info">
          <h1>Hoja de Ruta Inmobiliaria</h1>
          <h2 style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin: 0;">IVANA MOLINA & ASOCIADOS BIENES RAÍCES</h2>
        </div>
      </a>

      <div class="header-actions-right">
        <a href="../index.html" class="btn btn-secondary btn-sm btn-back-home">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver a la Web</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Contenedor Principal -->
  <main class="req-main-container">
    
    <!-- Hero Banner de la Propiedad -->
    <div class="req-hero-card glass-panel">
      <div class="req-hero-grid">
        <div class="req-hero-image-wrap">
          ${mainImage ? `
            <img src="../${mainImage}" alt="${prop.nombre}" class="req-hero-img">
          ` : `
            <div class="req-hero-placeholder">🏡</div>
          `}
          <div class="req-hero-badges">
            <span class="card-badge-operacion ${isAlquiler ? 'op-alquiler' : 'op-venta'}">${prop.operacion || 'Venta'}</span>
            <span class="card-badge-status ${(prop.estado === 'Alquilada' || prop.alquilada || prop.id === 5) ? 'status-alquilada' : 'status-lista'}">${(prop.estado === 'Alquilada' || prop.alquilada || prop.id === 5) ? 'Alquilada' : (prop.estado || 'Bueno')}</span>
            ${isAptoCredito ? `<span class="card-badge-credito">🏦 Apto Crédito</span>` : ''}
          </div>
          ${(prop.estado === 'Alquilada' || prop.alquilada || prop.id === 5) ? `<div class="ribbon-alquilada">Alquilada</div>` : ''}
        </div>

        <div class="req-hero-info">
          <div class="req-chip-label">
            <span>PLIEGO DE REQUISITOS Y CONDICIONES</span>
          </div>
          <h1 class="req-prop-title">${prop.nombre}</h1>
          <p class="req-prop-address">📍 ${prop.direccion || prop.ubicacion || '20 de Junio, Buenos Aires'}</p>
          
          <div class="req-quick-specs">
            <div class="spec-box">
              <span class="spec-label">Precio</span>
              <span class="spec-val highlight">${priceFormatted}</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Tipo</span>
              <span class="spec-val">${prop.tipo}</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Superficie</span>
              <span class="spec-val">${prop.superficie || 'A consultar'}</span>
            </div>
            ${prop.habitaciones ? `
              <div class="spec-box">
                <span class="spec-label">Ambientes</span>
                <span class="spec-val">${prop.habitaciones} hab / ${prop.banos || 1} baños</span>
              </div>
            ` : ''}
          </div>

          <div class="req-hero-actions">
            <a href="${wppUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="../index.html" class="btn btn-secondary">
              Ver en el Catálogo
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido Detallado de Requisitos -->
    <div class="req-content-body">
      ${parsedSectionsHtml}
      ${defaultSectionsHtml}
    </div>

    <!-- Banner Inferior de Contacto & Asesoramiento -->
    <div class="req-footer-contact glass-panel">
      <div class="footer-contact-text">
        <h3>¿Tenés dudas sobre los requisitos o querés coordinar una visita?</h3>
        <p>Nuestro equipo de martilleros y corredores colegiados está a tu disposición para asesorarte en cada paso.</p>
      </div>
      <div class="footer-contact-actions">
        <a href="${wppUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">
          <span>Hablar con Ivana Molina</span>
        </a>
        <a href="../index.html" class="btn btn-secondary">
          <span>Volver al Inicio</span>
        </a>
      </div>
    </div>

  </main>

  <!-- Footer Legal -->
  <footer class="app-footer" style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
    <p>Ivana Molina & Asociados Bienes Raíces • Matrícula 1048 • 20 de Junio, Buenos Aires</p>
  </footer>

</body>
</html>
`;
}

/**
 * Función Principal de Construcción
 */
async function buildAll() {
  console.log('--- INICIANDO COMPILACIÓN DE REQUISITOS (SOLO ALQUILER) ---');
  
  if (!fs.existsSync(PROPS_FILE)) {
    console.error('No se encontró el archivo de propiedades:', PROPS_FILE);
    return;
  }

  const props = JSON.parse(fs.readFileSync(PROPS_FILE, 'utf8'));
  console.log(`Cargadas ${props.length} propiedades en catálogo.`);

  let updatedProps = false;
  const activeAlquilerSlugs = new Set();

  for (const p of props) {
    const isAlquiler = (p.operacion || '').toLowerCase() === 'alquiler';
    const slug = SLUG_MAP[p.id] || slugify(p.nombre);
    
    if (p.slug !== slug) {
      p.slug = slug;
      updatedProps = true;
    }

    if (!isAlquiler) {
      continue;
    }

    activeAlquilerSlugs.add(`${slug}.html`);

    // Ubicar carpeta física
    const propDir = findPropertyDirectory(p);
    let pdfFile = null;
    let pdfText = null;

    if (propDir) {
      pdfFile = findPdfInDir(propDir);
      if (pdfFile) {
        console.log(`[ID ${p.id}] PDF detectado en ${pdfFile}`);
        pdfText = await extractTextFromPdf(pdfFile);
      }
    }

    // Generar archivo HTML
    const htmlContent = generateHtmlPage(p, slug, pdfText);
    const targetHtmlPath = path.join(REQUISITOS_DIR, `${slug}.html`);
    fs.writeFileSync(targetHtmlPath, htmlContent, 'utf8');
    console.log(`✓ Generado (Alquiler): /requisitos/${slug}.html`);
  }

  // Limpiar páginas HTML obsoletas (ej. ventas o propiedades eliminadas)
  const existingFiles = fs.readdirSync(REQUISITOS_DIR);
  for (const file of existingFiles) {
    if (file.endsWith('.html') && !activeAlquilerSlugs.has(file)) {
      fs.unlinkSync(path.join(REQUISITOS_DIR, file));
      console.log(`🗑️ Eliminado requisito no correspondiente a alquiler: /requisitos/${file}`);
    }
  }

  // Guardar archivo actualizado con los slugs
  if (updatedProps) {
    fs.writeFileSync(PROPS_FILE, JSON.stringify(props, null, 2), 'utf8');
    console.log('✓ data/propiedades.json sincronizado con slugs.');
  }

  console.log('--- COMPILACIÓN FINALIZADA CON ÉXITO ---');
}

buildAll().catch(err => console.error('Error durante la compilación:', err));
