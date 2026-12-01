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

  {
    slug: 'mitad-empresas-grandes-mexico-usa-ia-banxico',
    title: 'La mitad de las empresas grandes de México ya usa IA',
    h1: 'La mitad de las empresas grandes de México ya usa IA: lo que dice Banxico',
    description:
      'Banxico reporta que 48.5% de las empresas con más de 100 trabajadores ya usa IA, el doble que hace nueve meses. Qué significa y cómo no quedarte en el uso básico.',
    ogTitle: 'La mitad de las empresas grandes de México ya usa IA: lo que dice Banxico',
    ogDescription:
      'El uso de IA en empresas grandes se duplicó en nueve meses. La mayoría la usa para lo básico y casi la mitad no sabe medir si le deja dinero.',
    categoria: 'IA en empresas',
    readTime: 5,
    hero: 'card-capacitacion.webp',
    ctaTitle: '¿Tu empresa ya usa IA, pero no sabes cuánto te deja?',
    ctaText: 'En 20 minutos revisamos qué procesos tienes hoy y cuál conviene rediseñar primero para bajar costos y tiempos. Sin costo.',
    relacionados: [
      { slug: 'pymes-mexico-47-usa-ia-solo-11-avanzado.html', titulo: '47% de las PyMEs usa IA y solo 11% la aprovecha', desc: 'La brecha entre usar una herramienta y rediseñar un proceso.' },
      { slug: 'casos-reales-ia-empresas-mexicanas.html', titulo: 'Casos reales de IA en empresas mexicanas', desc: 'Siete resultados medidos, con cifras.' },
      { slug: '../servicios/capacitaciones-ia-empresas.html', titulo: 'Consultoría de IA para empresas', desc: 'Procesos nuevos con IA en cada departamento, con precio fijo.' },
    ],
    contenido: `
<p>El Banco de México publicó en su Reporte sobre las Economías Regionales un dato que cambia la conversación: <strong>48.5% de las empresas mexicanas con más de 100 trabajadores ya usa inteligencia artificial</strong> (junio de 2026). En septiembre de 2025 eran 24.3%. En nueve meses, el doble.</p>

<p>Banxico aclara que las preguntas de los dos levantamientos no son idénticas, así que hay que leerlo como tendencia y no como medición exacta. Aun así, la dirección es clara: la IA dejó de ser un piloto.</p>

<h2>Los números que importan</h2>

<ul>
  <li><strong>48.5%</strong> de las empresas grandes usa IA hoy, y <strong>64.8%</strong> espera usarla en los próximos tres años.</li>
  <li><strong>Depende del tamaño, no de la ciudad.</strong> En empresas de más de 1,000 trabajadores la adopción llega a 69.9%; en las de 101 a 250, a 43.7%. Entre regiones casi no hay diferencia: norte 45.8%, centro 51.2%.</li>
  <li><strong>Para qué la usan.</strong> Contenido visual, procesamiento de datos y generación de texto. En manufactura domina el procesamiento de datos.</li>
</ul>

<h2>El problema: casi todos se quedan en lo básico</h2>

<p>Usarla no es lo mismo que sacarle dinero. Un estudio de Strand Partners para Amazon Web Services encontró que, entre las empresas mexicanas que ya usan IA, <strong>63% sigue en un nivel básico</strong>, 24% en intermedio y solo 13% en avanzado. Y otro dato del mismo estudio, reportado por Expansión: 46% no tiene una forma confiable de medir el retorno de lo que invierte.</p>

<p>Traducido: la mayoría compró licencias y le dijo a su gente "úsenla". Alguien redacta correos más rápido, alguien resume un PDF. El proceso sigue igual, el costo sigue igual y nadie puede decir cuánto se ahorró.</p>

<h2>Cómo se ve cuando sí deja dinero</h2>

<p>La diferencia está en rediseñar el proceso completo, no en darle una herramienta a cada persona. Tres ejemplos de empresas con las que trabajamos:</p>

<ul>
  <li>Una desarrolladora de vivienda donde un agente lee los archivos de cada departamento y arma el tablero de dirección: detectó <strong>$4 millones de pesos al año</strong> de ahorro en un solo departamento.</li>
  <li>Una distribuidora farmacéutica que cotizaba requerimientos en días y hoy lo hace en <strong>15 minutos</strong>, conectada a sus proveedores.</li>
  <li>Reclutamiento de obra por WhatsApp: <strong>más de 8,000 contratistas</strong> calificados en dos semanas.</li>
</ul>

<p>En los tres casos hay un número antes y un número después. Eso es lo que le falta al 46% que no sabe medir.</p>

<h2>Y que crezca con orden: ISO/IEC 42001 e ISO 27001</h2>

<p>Cuando la IA entra a todos los departamentos, también entran riesgos: datos de clientes en herramientas que nadie autorizó, decisiones que nadie revisa. ISO/IEC 42001 (gestión de inteligencia artificial) e ISO 27001 (seguridad de la información) son las dos normas que ordenan eso: qué datos toca cada uso de IA, quién responde y qué pasa si falla. Cada vez más clientes grandes lo piden a sus proveedores.</p>

<h2>Qué hacemos en GH Specialist</h2>

<p>Desarrollamos e implementamos procesos nuevos con IA dentro de tu empresa, sobre tus archivos y tu operación real. No es solo una capacitación: es una consultoría para bajar costos, bajar tiempos y subir la utilidad, con criterio de ISO/IEC 42001 e ISO 27001, y tu equipo se queda sabiendo operar lo que se implementó. Puedes ver el programa en <a href="../servicios/capacitaciones-ia-empresas.html">consultoría de IA para empresas</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://ecosistemastartup.com/mexico-485-de-empresas-grandes-ya-usa-ia-segun-banxico/" target="_blank" rel="noopener">Ecosistema Startup: 48.5% de empresas grandes ya usa IA, según Banxico</a></li>
  <li><a href="https://www.xataka.com.mx/robotica-e-ia/mexico-tiene-2-5-millones-empresas-usando-ia-problema-que-mayoria-solo-usa-para-basico" target="_blank" rel="noopener">Xataka México: casi la mitad de las empresas ya usa IA, la mayoría para lo básico</a></li>
  <li><a href="https://expansion.mx/tecnologia/2026/08/18/empresas-usan-ia-pero-no-sabe-medir-ganancias-amazon" target="_blank" rel="noopener">Expansión: las empresas usan IA, pero no saben medir sus ganancias</a></li>
</ul>
`,
  },

  {
    slug: 'pymes-mexico-47-usa-ia-solo-11-avanzado',
    title: '47% de las PyMEs en México usa IA; solo 11% la aprovecha',
    h1: '47% de las PyMEs en México usa IA y solo 11% la aprovecha de verdad',
    description:
      'Casi la mitad de las PyMEs mexicanas ya usa IA, pero solo 11% llega a un nivel avanzado. Dónde está la brecha y cuál es la primera tarea que conviene delegar.',
    ogTitle: '47% de las PyMEs en México usa IA y solo 11% la aprovecha de verdad',
    ogDescription:
      'El freno no es la tecnología: 45.5% de las empresas que no usan IA no sabe cómo implementarla. Por dónde empezar sin contratar un área de sistemas.',
    categoria: 'IA en empresas',
    readTime: 5,
    hero: 'card-cotizador.webp',
    ctaTitle: '¿Cuál sería la primera tarea que le delegarías a un agente?',
    ctaText: 'Cuéntanos tu operación y en 20 minutos te decimos por dónde empezar y cuánto cuesta. Sin costo.',
    relacionados: [
      { slug: 'mitad-empresas-grandes-mexico-usa-ia-banxico.html', titulo: 'La mitad de las empresas grandes ya usa IA', desc: 'Lo que dice Banxico y por qué casi todas se quedan en lo básico.' },
      { slug: 'casos-reales-ia-empresas-mexicanas.html', titulo: 'Casos reales de IA en empresas mexicanas', desc: 'Siete resultados medidos, con cifras.' },
      { slug: 'anthropic-retrasa-modelo-18000-fallos-seguridad-empresas.html', titulo: 'Anthropic corrige 18,000 fallos de seguridad', desc: 'La lección de seguridad para una empresa mexicana.' },
    ],
    contenido: `
<p>El 47% de las PyMEs mexicanas ya usa inteligencia artificial, pero <strong>solo 11% llega a un nivel avanzado de integración</strong>. El dato es del estudio "Desbloqueando el potencial de la IA en México 2026", que Strand Partners hizo para Amazon Web Services, y se retomó este 30 de noviembre.</p>

<p>Esa distancia, entre usar una herramienta y rediseñar un proceso, es la diferencia entre ahorrarse unas horas a la semana y ganar capacidad real de operación.</p>

<h2>Lo que dicen los estudios</h2>

<ul>
  <li><strong>AWS / Strand Partners:</strong> 48% de las empresas mexicanas usa IA, contra 38% un año antes. Son unas 550,000 empresas nuevas en doce meses y más de 2.5 millones en total.</li>
  <li><strong>ASEM, Radiografía del Emprendimiento 2026:</strong> 70.2% de las empresas encuestadas usa IA en algún proceso; el año anterior era 54.5%. La usan sobre todo para diseño gráfico (50.5%), análisis de datos (38.4%) y textos (38.2%).</li>
  <li><strong>El nivel:</strong> entre las que ya la usan, 63% está en nivel básico, 24% en intermedio y 13% en avanzado.</li>
</ul>

<p>Las cifras cambian según cómo pregunta cada estudio, pero todas apuntan a lo mismo: muchas empresas la tienen, pocas la aprovechan.</p>

<h2>El freno no es la tecnología</h2>

<p>Según ASEM, entre las empresas que todavía no usan IA, <strong>45.5% no sabe cómo implementarla</strong> y 40.5% no identifica para qué le serviría. No es falta de dinero ni de equipo de sistemas: es no saber por dónde empezar.</p>

<p>Hay una señal buena: 25.5% de las empresas que usan IA ya la aplica para automatizar con agentes o copilotos, y en consultoría y servicios profesionales sube a 41.1%. Ahí es donde se nota el resultado.</p>

<h2>Por dónde empezar: una tarea, no una herramienta</h2>

<p>El error común es comprar la herramienta y esperar que la gente le encuentre uso. Funciona al revés: se elige una tarea que se repite todos los días y que hoy le cuesta horas a alguien, y se rediseña completa.</p>

<ol>
  <li><strong>Contestar y dar seguimiento a prospectos.</strong> Un agente en WhatsApp que responde al momento, califica y agenda, conectado a tu CRM.</li>
  <li><strong>Cotizar.</strong> Que la cotización salga en minutos con tus precios y tus proveedores, no en días.</li>
  <li><strong>Reportes de dirección.</strong> Que los números de cada área se armen solos desde los archivos que ya existen.</li>
</ol>

<p>Con una sola de esas tres funcionando ya hay un antes y un después que se puede medir en horas y en pesos.</p>

<h2>Y con orden: ISO/IEC 42001 e ISO 27001</h2>

<p>En una PyME el riesgo más común es que cada quien use la IA que quiera con la información de los clientes. ISO/IEC 42001 (gestión de inteligencia artificial) e ISO 27001 (seguridad de la información) dan el criterio para evitarlo: qué datos puede tocar cada herramienta, quién es responsable y qué se hace si algo sale mal. Trabajar así también abre puertas con clientes grandes que ya lo exigen.</p>

<h2>Qué hacemos en GH Specialist</h2>

<p>Desarrollamos e implementamos el proceso completo y lo dejamos funcionando en tu empresa: agentes de WhatsApp con CRM, cotizadores, reportes automáticos. No es solo una capacitación; es una consultoría para bajar costos y tiempos y subir la utilidad, con precio fijo y con criterio de ISO/IEC 42001 e ISO 27001. Puedes ver cómo trabajamos en <a href="../servicios/capacitaciones-ia-empresas.html">consultoría de IA para empresas</a> y los resultados en <a href="casos-reales-ia-empresas-mexicanas.html">casos reales</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://prensamercosur.org/2026/11/30/mexico-pymes-en-mexico-47-usa-ia-solo-11-agentes/" target="_blank" rel="noopener">Prensa Mercosur: PyMEs en México, 47% usa IA y solo 11% a nivel avanzado</a></li>
  <li><a href="https://www.xataka.com.mx/robotica-e-ia/mexico-tiene-2-5-millones-empresas-usando-ia-problema-que-mayoria-solo-usa-para-basico" target="_blank" rel="noopener">Xataka México: más de 2.5 millones de empresas ya usan IA</a></li>
</ul>
`,
  },

  {
    slug: 'ia-google-anthropic-falla-18-anos-arranque-servidores',
    title: 'IA de Google y Anthropic halla falla de 18 años',
    h1: 'La IA de Google y Anthropic encontró una falla de 18 años en el arranque de los servidores',
    description:
      'Modelos de IA de Google y Anthropic hallaron por separado una falla crítica de 18 años en el arranque por red de servidores. Qué revisar hoy en tu empresa.',
    ogTitle: 'La IA de Google y Anthropic encontró una falla de 18 años en el arranque de los servidores',
    ogDescription:
      'CVE-2026-97631 permite ejecutar código antes de que cargue el sistema operativo. El parche existe, pero el firmware tarda meses en llegar a cada servidor.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'anthropic-retrasa-modelo-18000-fallos-seguridad-empresas.html', titulo: 'Anthropic frena su modelo y corrige 18,000 fallos', desc: 'La lección de seguridad para una empresa mexicana.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'anthropic-cifrado-poscuantico-que-hacer-en-tu-empresa.html', titulo: 'Cifrado poscuántico: qué hacer en tu empresa', desc: 'Lo que cambia y por dónde empezar.' },
    ],
    contenido: `
<p>Modelos de inteligencia artificial de Google y de Anthropic encontraron, cada uno por su lado, <strong>una falla crítica que llevaba 18 años en el código con el que arrancan la mayoría de los servidores</strong>. Las dos empresas publicaron sus relatos la semana pasada y este lunes 30 de noviembre, y The Hacker News lo reportó el 1 de diciembre de 2026.</p>

<p>La falla ya tiene corrección. El problema es otro: el arreglo tarda meses en llegar a cada equipo, y mientras tanto la misma IA que la encontró está al alcance de quien quiera buscarla.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>La falla:</strong> se registró como CVE-2026-97631 y está en EDK II, el código abierto que la mayoría de los fabricantes usa para construir el firmware UEFI, lo primero que corre cuando se enciende una computadora. TianoCore, el proyecto que lo mantiene, la calificó con 9.5 de 10.</li>
  <li><strong>Dónde está:</strong> en el arranque por red (PXE), la función con la que una empresa instala o reinstala el sistema de muchos servidores a la vez.</li>
  <li><strong>Qué permite:</strong> un atacante que alcance la máquina por la red mientras arranca puede ejecutar código antes de que cargue el sistema operativo. No necesita contraseña. En pruebas de laboratorio, el equipo de Google logró arrancar un sistema sin firma con Secure Boot encendido.</li>
  <li><strong>Quién la encontró:</strong> el equipo de seguridad de firmware de Google, en mayo, con un proceso de revisión montado sobre sus modelos Gemini. Anthropic dice que un modelo interno de investigación, aún no publicado, la halló a principios de septiembre trabajando solo con el código, y que además propuso el arreglo, las pruebas y las reglas de detección. Un tercer equipo, de un fabricante de chips que no se nombró, también la encontró por su cuenta.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe</strong> que el arreglo se integró a EDK II el 15 de octubre y que HPE y Supermicro ya publicaron versiones corregidas de BIOS para varios de sus modelos. En Supermicro, muchas tarjetas antiguas solo reciben el firmware bajo pedido.</li>
  <li><strong>Se sabe</strong> que no afecta igual a todos: según Red Hat, los equipos que arrancan desde su disco local y los que ya están encendidos no quedan expuestos por esta vía. El resultado seguro del ataque es que la máquina se cuelgue al arrancar; ejecutar código exige conocer la versión exacta del firmware.</li>
  <li><strong>No se reporta</strong> en estas fuentes ningún ataque real que la haya usado.</li>
  <li><strong>No se sabe</strong> cuándo quedará corregida en todos los equipos. Anthropic estima, con base en casos anteriores, que un arreglo crítico de firmware tarda de 6 a 12 meses o más en llegar a las máquinas instaladas.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<p>Si tu empresa tiene servidores propios, en un site o en un rack de oficina, o tu proveedor de sistemas instala equipos por red, esta falla te toca directo. Y aunque no los tengas, la lección es la misma para cualquiera:</p>

<ul>
  <li><strong>Actualizar Windows o Linux no actualiza el BIOS.</strong> El firmware se instala aparte, modelo por modelo, y casi nadie lleva ese control.</li>
  <li><strong>La IA ya encuentra en semanas lo que nadie vio en 18 años.</strong> Tres equipos distintos dieron con la misma falla en pocos meses. Lo que encuentra un defensor lo puede encontrar un atacante.</li>
  <li><strong>El tiempo entre "existe el parche" y "está instalado" es el riesgo.</strong> Ahí es donde una empresa sin inventario se queda expuesta sin saberlo.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de tus servidores</strong> con marca, modelo y versión de BIOS. Si no existe esa lista, ese es el primer hallazgo.</li>
  <li><strong>Pregunta a tu proveedor o a tu área de TI</strong> si ya está disponible el BIOS corregido para cada modelo y cuándo se instala.</li>
  <li><strong>Apaga el arranque por red (PXE)</strong> en los equipos que no lo usan.</li>
  <li><strong>Aísla la red de instalación de equipos</strong> del resto de la oficina y de internet.</li>
  <li><strong>Pide filtrar los mensajes ICMP de tamaño excesivo</strong> hacia esas redes, sin bloquear todo ICMP, como recomienda el ingeniero de Google que firmó el análisis.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 pide justo lo que aquí hace falta: un inventario de activos, un responsable por cada uno y un proceso para aplicar parches con fecha. Una empresa que trabaja así no se entera por las noticias; revisa su lista y sabe en una tarde qué equipos le faltan.</p>

<p>ISO/IEC 42001 cubre la otra mitad: cómo se usa la IA dentro de la empresa, con qué datos y bajo qué controles. La misma tecnología que encontró esta falla ya trabaja en tu operación; conviene que lo haga con reglas. En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días lo que tu empresa tiene expuesto, con accesos de solo lectura, y un reporte mensual que una persona revisa contigo: una hoja para Dirección en español llano y una hoja técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD, con el mismo precio en México y en Estados Unidos.</p>

<p>Además, los procesos de IA que implementamos en cada departamento se diseñan con criterio de ISO/IEC 42001 e ISO 27001: evaluación de riesgos, control de datos y responsables definidos. Si quieres saber cómo se vería en tu operación, empieza por <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://thehackernews.com/2026/12/google-and-anthropic-ai-found-18-year.html" target="_blank" rel="noopener">The Hacker News: Google and Anthropic AI found an 18-year-old UEFI flaw that can bypass Secure Boot</a></li>
  <li><a href="https://www.anthropic.com/research/server-firmware-vulnerability" target="_blank" rel="noopener">Anthropic: relato de investigación sobre la vulnerabilidad en firmware de servidores</a></li>
  <li><a href="https://security.googlecloudcommunity.com/community-blog-42/pxecute-cve-2026-97631-eighteen-years-in-plain-sight-and-the-new-reality-of-firmware-embargoes-8595" target="_blank" rel="noopener">Google Cloud Security: análisis técnico de CVE-2026-97631</a></li>
</ul>
`,
  },
];
