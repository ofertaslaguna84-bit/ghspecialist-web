/**
 * Artículos de noticias de IA y ciberseguridad bajadas a empresas (30 nov 2026).
 * Regla: solo hechos con fuente enlazada; lo que no está confirmado se dice así.
 */
const HERO = 'img/inspector-hacker/og-inspector-hacker.jpg';
const CTA_TITLE = '¿Sabes qué tiene tu empresa expuesto a internet hoy?';
const CTA_TEXT =
  'Diagnóstico de 15 minutos, sin costo: qué tienes (sitio, apps, servidores, nube, correo), quién lo cuida hoy y por dónde conviene empezar.';

export const ARTICULOS_NOTICIAS = [
  {
    slug: 'anthropic-cifrado-poscuantico-que-hacer-en-tu-empresa',
    title: 'Anthropic y el cifrado poscuántico: qué hacer en tu empresa',
    h1: 'Anthropic y el cifrado poscuántico: qué debe hacer tu empresa hoy',
    description:
      'Reuters reporta que Anthropic anunciará un hallazgo de su IA sobre el cifrado poscuántico. Qué se sabe, qué no está confirmado y qué revisar en tu empresa esta semana.',
    ogTitle: 'Anthropic y el cifrado poscuántico: qué debe hacer tu empresa hoy',
    ogDescription:
      'La IA de Anthropic habría encontrado una debilidad en el cifrado del futuro. Tu banca y tu correo siguen seguros hoy; lo que cambia es la velocidad con la que la IA encuentra fallas.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'anthropic-retrasa-modelo-18000-fallos-seguridad-empresas.html', titulo: 'Anthropic frena su modelo y corrige 18,000 fallos', desc: 'La otra noticia del día y lo que le enseña a una empresa mexicana.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'casos-reales-ia-empresas-mexicanas.html', titulo: 'Casos reales de IA en empresas mexicanas', desc: 'Siete resultados medidos, con cifras.' },
    ],
    contenido: `
<p>Este 30 de noviembre de 2026, Reuters reportó que Anthropic, la empresa detrás de Claude, prepara un anuncio sobre la seguridad del cifrado poscuántico. Según tres fuentes citadas por la agencia, sus modelos de inteligencia artificial habrían encontrado una debilidad en los algoritmos que se diseñaron para proteger la información cuando existan computadoras cuánticas potentes.</p>

<p>Lo primero, para que nadie se asuste de más: <strong>tu banca en línea, tu correo y tu WhatsApp siguen igual de seguros hoy que ayer.</strong> Lo segundo: la noticia sí le importa a tu empresa, pero por una razón distinta a la que circula en redes.</p>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Lo que se reportó.</strong> Anthropic planea publicar esta semana un resultado de criptoanálisis. El criptógrafo Nadim Kobeissi dijo haber visto el documento y lo calificó de muy significativo.</li>
  <li><strong>No es RSA.</strong> Durante días corrió el rumor de que la IA había roto RSA-2048, el cifrado que protege buena parte del internet actual. Las fuentes de Reuters y el propio Kobeissi dicen que el hallazgo no tiene que ver con RSA.</li>
  <li><strong>A qué apunta.</strong> Según The Guardian y otros reportes, el resultado toca los esquemas basados en retículas, como ML-KEM, que el NIST de Estados Unidos estandarizó para la era cuántica.</li>
  <li><strong>Riesgo práctico hoy.</strong> Los reportes coinciden en que el método necesitaría una computadora cuántica suficientemente potente, que todavía no existe. No hay señal de una amenaza inmediata para los sistemas en uso.</li>
  <li><strong>Lo que falta.</strong> Al momento de escribir esto, Anthropic no lo ha publicado oficialmente. Un grupo independiente de 21 criptógrafos de Stanford, MIT y Johns Hopkins, entre otros, se formó para revisar este tipo de hallazgos.</li>
</ul>

<h2>Por qué sí le importa a una empresa mexicana</h2>

<p>El dato de fondo no es el algoritmo. Es quién encontró la falla: un modelo de IA, trabajando sobre matemáticas que los mejores especialistas del mundo llevaban años revisando.</p>

<p>Si una IA puede encontrar una debilidad en un estándar internacional, encontrar un servidor sin actualizar, una contraseña filtrada o un respaldo abierto en la nube de una empresa mediana es mucho más fácil. Y esa misma capacidad la tienen quienes atacan.</p>

<p>La mayoría de los incidentes en empresas no vienen de romper cifrado. Vienen de lo básico que nadie está mirando: un subdominio olvidado, un panel de administración expuesto, un proveedor que dejó una llave en el código.</p>

<h2>Qué revisar esta semana</h2>

<ol>
  <li><strong>Haz la lista de lo que tienes expuesto a internet.</strong> Sitio, tienda en línea, correo, servidores, nube, sistemas de terceros. Lo que no está en la lista no lo cuida nadie.</li>
  <li><strong>Identifica quién lo cuida.</strong> Con nombre y apellido. "El de sistemas" o "el proveedor" no es respuesta si nadie revisa cada mes.</li>
  <li><strong>Pregunta a tus proveedores por su plan poscuántico.</strong> Banco, nube, ERP, correo. No tienes que migrar nada hoy; sí conviene saber quién ya lo tiene en su calendario.</li>
  <li><strong>Ubica la información que debe seguir siendo secreta en 10 años.</strong> Contratos, expedientes, datos de clientes. Es la que más se afecta si el cifrado de hoy cae después.</li>
  <li><strong>Pon vigilancia continua.</strong> Una revisión al año ya no alcanza cuando las fallas se encuentran con IA en horas.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>Son las dos normas internacionales que ordenan justo lo que esta noticia deja al descubierto.</p>

<ul>
  <li><strong>ISO 27001</strong> es la norma del sistema de gestión de seguridad de la información: qué información tienes, quién puede verla, cómo se protege y qué se hace cuando algo falla.</li>
  <li><strong>ISO/IEC 42001</strong> es la norma del sistema de gestión de inteligencia artificial: evaluar riesgos e impacto de cada uso de IA, controlar los datos que toca y dejar responsables definidos.</li>
</ul>

<p>Una empresa que trabaja con ese criterio no depende de enterarse por las noticias: ya tiene inventario, responsables y un proceso para reaccionar. Y cada vez más clientes grandes, aseguradoras y licitaciones lo piden a sus proveedores antes de firmar.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días lo que tu empresa tiene expuesto, con accesos de solo lectura, y un reporte mensual que una persona revisa contigo: una hoja para Dirección en español llano y una hoja técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD, con el mismo precio en México y en Estados Unidos.</p>

<p>Además, los procesos de IA que implementamos en cada departamento se diseñan con criterio de ISO/IEC 42001 e ISO 27001: evaluación de riesgos, control de datos y responsables definidos. Si quieres saber cómo se vería en tu operación, empieza por <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://cointelegraph.es/news/anthropic-plans-announcement-post-quantum-encryption-security-reuters" target="_blank" rel="noopener">Cointelegraph en Español: Anthropic planea anunciar novedades sobre la seguridad del cifrado poscuántico (Reuters)</a></li>
  <li><a href="https://the-decoder.com/anthropic-reportedly-used-claude-to-find-a-potential-flaw-in-encryption-meant-to-withstand-future-quantum-computers/" target="_blank" rel="noopener">The Decoder: Anthropic reportedly used Claude to find a potential flaw in post-quantum encryption</a></li>
  <li><a href="https://www.notebookcheck.net/Anthropic-encryption-rumors-What-they-mean-for-your-online-banking.1463174.0.html" target="_blank" rel="noopener">Notebookcheck: Anthropic encryption rumors, what they mean for your online banking</a></li>
</ul>
`,
  },

  {
    slug: 'anthropic-retrasa-modelo-18000-fallos-seguridad-empresas',
    title: 'Anthropic frena su modelo de IA y corrige 18,000 fallos',
    h1: 'Anthropic frena su modelo y corrige 18,000 fallos: la lección para tu empresa',
    description:
      'Dario Amodei retrasó seis semanas el próximo modelo de Anthropic para reforzar su seguridad y corregir más de 18,000 fallos internos. Qué significa para una empresa mexicana.',
    ogTitle: 'Anthropic frena su modelo y corrige 18,000 fallos: la lección para tu empresa',
    ogDescription:
      'Si la empresa de IA más cuidadosa del mundo encontró 18,000 fallos en casa usando IA, ¿cuántos tiene la tuya que nadie ha buscado?',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'anthropic-cifrado-poscuantico-que-hacer-en-tu-empresa.html', titulo: 'Anthropic y el cifrado poscuántico', desc: 'Qué se sabe, qué no está confirmado y qué revisar en tu empresa.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'casos-reales-ia-empresas-mexicanas.html', titulo: 'Casos reales de IA en empresas mexicanas', desc: 'Siete resultados medidos, con cifras.' },
    ],
    contenido: `
<p>Este 30 de noviembre de 2026, Dario Amodei, director de Anthropic, publicó que la empresa retrasó al menos seis semanas el entrenamiento de su próximo modelo de inteligencia artificial, de noviembre a enero. El motivo: reforzar su seguridad antes de seguir avanzando.</p>

<p>Según la nota de Milenio, Anthropic movió a decenas de ingenieros que normalmente construyen modelos nuevos a proyectos de seguridad, y corrigió <strong>más de 18,000 fallos internos</strong>. Amodei aclaró que el retraso no se debe a ningún incidente: es una medida preventiva.</p>

<h2>Lo que pasó, en cuatro puntos</h2>

<ul>
  <li><strong>Seis semanas de pausa.</strong> En una carrera donde los líderes rara vez se separan por más de unos meses, es mucho tiempo. Aun así lo hicieron.</li>
  <li><strong>18,000 fallos encontrados y corregidos.</strong> Amodei dijo que la cifra es representativa de lo que la detección de vulnerabilidades con IA está encontrando en todo el sector.</li>
  <li><strong>Contexto de más ataques.</strong> El anuncio llega en medio de un aumento fuerte de ciberataques a nivel mundial y de llamados de varios directivos de la industria a bajar el ritmo.</li>
  <li><strong>Propuesta de regla.</strong> Anthropic pidió legislar para que no se lancen modelos potentes sin mejoras de seguridad equivalentes.</li>
</ul>

<h2>La lección para una empresa mexicana</h2>

<p>Anthropic es de las empresas que más invierten en seguridad en el mundo. Y cuando usó sus propios modelos para buscar fallas en casa, encontró miles.</p>

<p>La pregunta incómoda es cuántas tiene una empresa que nunca ha buscado. La respuesta casi nunca es cero; simplemente nadie las ha contado. Y las herramientas que hoy encuentran esos fallos también están en manos de quien ataca.</p>

<p>Hay una segunda lección, de dirección más que de sistemas: <strong>detenerse a arreglar cuesta menos que un incidente.</strong> Seis semanas de retraso es caro. Un robo de información, un sitio caído en temporada alta o un secuestro de datos es más caro.</p>

<h2>Tres decisiones que puedes tomar este mes</h2>

<ol>
  <li><strong>Busca tus fallos antes que alguien más.</strong> Inventario de lo que tienes expuesto a internet y una primera revisión con prioridades: qué es urgente, qué puede esperar.</li>
  <li><strong>Deja vigilancia permanente.</strong> Los 18,000 fallos de Anthropic no aparecieron en una auditoría anual, sino con IA revisando de forma continua. Lo que se revisa una vez al año se entera tarde.</li>
  <li><strong>Pon reglas antes de meter IA a tu operación.</strong> Qué datos puede ver, quién responde por cada proceso, qué pasa si se equivoca. Implementar IA sin eso es abrir puertas nuevas sin cerradura.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>Son las dos normas internacionales que ordenan justo lo que esta noticia deja al descubierto.</p>

<ul>
  <li><strong>ISO 27001</strong> es la norma del sistema de gestión de seguridad de la información: qué información tienes, quién puede verla, cómo se protege y qué se hace cuando algo falla.</li>
  <li><strong>ISO/IEC 42001</strong> es la norma del sistema de gestión de inteligencia artificial: evaluar riesgos e impacto de cada uso de IA, controlar los datos que toca y dejar responsables definidos.</li>
</ul>

<p>Una empresa que trabaja con ese criterio no depende de enterarse por las noticias: ya tiene inventario, responsables y un proceso para reaccionar. Y cada vez más clientes grandes, aseguradoras y licitaciones lo piden a sus proveedores antes de firmar.</p>

<h2>Cómo lo hacemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días tu sitio, tus aplicaciones, tus servidores y tu nube con accesos de solo lectura, y cada mes un reporte que una persona revisa contigo: una hoja para Dirección y una hoja técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez e incluye el inventario de lo expuesto y el primer reporte con prioridades. Los planes mensuales empiezan en $900 USD.</p>

<p>Y cuando desarrollamos e implementamos procesos nuevos con IA en una empresa, lo hacemos con criterio de ISO/IEC 42001 e ISO 27001: evaluación de riesgos, control de datos y responsables definidos. El resultado que buscamos es el de siempre: menos costo, menos tiempo y más utilidad, sin abrirle la puerta a un problema nuevo. Puedes ver cómo trabajamos en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.milenio.com/negocios/anthropic-frena-su-proximo-modelo-de-ia-para-reforzar-la-seguridad" target="_blank" rel="noopener">Milenio: Anthropic retrasa nuevo modelo de IA para reforzar la seguridad</a></li>
  <li><a href="https://cointelegraph.es/news/anthropic-plans-announcement-post-quantum-encryption-security-reuters" target="_blank" rel="noopener">Cointelegraph en Español: Anthropic retrasa el entrenamiento de su próximo modelo (Reuters)</a></li>
</ul>
`,
  },
];
