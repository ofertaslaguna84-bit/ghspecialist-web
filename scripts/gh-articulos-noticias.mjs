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

  {
    slug: 'canada-ciberataque-gobierno-robo-datos-ia-que-revisar-empresa',
    title: 'Canadá confirma ciberataque; sospechan uso de IA',
    h1: 'Canadá confirma un ciberataque con robo de datos a su gobierno y sospecha que se hizo con IA',
    description:
      'El gobierno de Canadá confirmó el 1 de diciembre de 2026 un ciberataque con robo de datos y sospecha de herramientas de IA. Qué revisar hoy en tu empresa.',
    ogTitle: 'Canadá confirma un ciberataque con robo de datos a su gobierno y sospecha que se hizo con IA',
    ogDescription:
      'Afectó a Exteriores y a Defensa, tumbó varios portales y pasaron días entre la intrusión y el aviso público. La lección para una empresa mexicana.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'ia-google-anthropic-falla-18-anos-arranque-servidores.html', titulo: 'IA de Google y Anthropic halla falla de 18 años', desc: 'Por qué el parche tarda meses en llegar a tus servidores.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'anthropic-retrasa-modelo-18000-fallos-seguridad-empresas.html', titulo: 'Anthropic frena su modelo y corrige 18,000 fallos', desc: 'La lección de seguridad para una empresa mexicana.' },
    ],
    contenido: `
<p>El gobierno de Canadá confirmó este martes 1 de diciembre de 2026 que <strong>un ciberataque contra sus redes terminó en robo de datos</strong>. El primer ministro Mark Carney lo dijo así: "Hay algunos datos comprometidos". Su canciller señaló que la actividad parecía venir de atacantes que usaron herramientas con inteligencia artificial.</p>

<p>No es una empresa chica ni un sistema olvidado: es un gobierno del G7, con centro nacional de ciberseguridad, y aun así tuvo que apagar portales y avisar a los afectados. Vale la pena ver qué pasó y qué le deja a una empresa mexicana.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>La intrusión:</strong> el ministerio de Exteriores detectó el 25 de noviembre una intrusión en su sistema de permisos de exportación, que Infobae y EFE identifican como NEXCOL. El sistema se desconectó y volvió a operar el sábado.</li>
  <li><strong>El aviso:</strong> el lunes 30 de noviembre por la noche, el gobierno informó de actividad no autorizada en sus redes "durante las últimas semanas", según AP.</li>
  <li><strong>La confirmación:</strong> el martes 1 de diciembre, el ministro de Defensa, David McGuinty, confirmó que hubo robo de datos, que su ministerio está entre los afectados y que se está notificando a las personas involucradas.</li>
  <li><strong>Los portales:</strong> varios sitios del gobierno se suspendieron temporalmente, entre ellos el de reclutamiento militar. El gobierno advirtió que algunos podrían quedar fuera de línea mientras se instalaban parches.</li>
  <li><strong>La IA:</strong> la canciller Anita Anand dijo que la actividad "parecía estar relacionada con atacantes que utilizaban herramientas habilitadas por IA", de acuerdo con AP. Carney agregó que este tipo de amenaza "no hará más que aumentar debido a los avances en la IA".</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe</strong> que hubo datos sustraídos y que afectó al menos a Exteriores y a Defensa.</li>
  <li><strong>Se reporta, sin detalle oficial,</strong> que fueron al menos 125 mil archivos. EFE atribuye la cifra a estimaciones citadas por la cadena CBC, y CTV News la lleva en su titular; las autoridades no han dicho qué documentos son.</li>
  <li><strong>No está confirmado</strong> el uso de IA: es lo que "parecía" según la canciller. Ninguna fuente nombra una herramienta o un modelo.</li>
  <li><strong>No se sabe</strong> quién atacó, qué información se llevó, a cuántas personas afecta ni cómo entraron. McGuinty no precisó si se robaron datos de quienes pidieron entrar al ejército.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Pasaron días entre la intrusión y el aviso.</strong> Se detectó el 25 de noviembre y se hizo público el 30. En una empresa sin vigilancia diaria ese tiempo suele ser mucho más largo, y muchas veces quien avisa es el cliente o el banco.</li>
  <li><strong>La IA le permite al atacante repetir el mismo ataque contra muchos.</strong> El Centro Canadiense para la Ciberseguridad lo explicó así: las herramientas automatizadas con IA permiten repetir etapas de un ataque contra muchos objetivos. Ya no hace falta ser un blanco importante para que te toque.</li>
  <li><strong>Lo que cayó fue un sistema de trámites.</strong> Un portal de permisos y uno de reclutamiento, con datos de personas y de empresas. Tu equivalente es el portal de clientes, el de proveedores, la bolsa de trabajo o el CRM.</li>
  <li><strong>Apagar el servicio fue parte de la respuesta.</strong> Si mañana tuvieras que apagar tu sistema de pedidos o de facturación tres días, ¿cómo operas?</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de lo que tu empresa tiene expuesto a internet:</strong> sitio, portales, correo, accesos remotos, CRM y formularios. Lo que no está en la lista nadie lo vigila.</li>
  <li><strong>Revisa quién tiene acceso</strong> a cada sistema y quita las cuentas de quien ya no trabaja ahí.</li>
  <li><strong>Activa la verificación en dos pasos</strong> en correo, banca, CRM y paneles de administración.</li>
  <li><strong>Confirma que los parches pendientes tienen fecha</strong> y responsable, empezando por lo que da a internet.</li>
  <li><strong>Escribe en una hoja qué harías si tienes que apagar un sistema:</strong> quién decide, a quién se avisa y cómo se sigue trabajando mientras tanto.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 ordena justo lo que este caso puso a prueba: inventario de activos, control de accesos, registro y revisión de eventos, y un plan de respuesta a incidentes que diga quién avisa a quién y en cuánto tiempo. Con eso, un incidente se detecta antes y se contiene sin improvisar.</p>

<p>ISO/IEC 42001 atiende el otro lado: la IA que ya usa tu propia empresa. Con qué datos trabaja, quién la supervisa y qué puede hacer por su cuenta. Si los atacantes ya la usan, conviene que tu operación la use con reglas. En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días lo que tu empresa tiene expuesto, con accesos de solo lectura, y un reporte mensual que una persona revisa contigo: una hoja para Dirección en español llano y una hoja técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD, con el mismo precio en México y en Estados Unidos.</p>

<p>Además, los procesos de IA que implementamos en cada departamento se diseñan con criterio de ISO/IEC 42001 e ISO 27001: evaluación de riesgos, control de datos y responsables definidos. Si quieres saber cómo se vería en tu operación, empieza por <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.proceso.com.mx/internacional/2026/12/1/canada-confirma-ciberataque-y-robo-de-datos-en-sitios-gubernamentales-384656.html" target="_blank" rel="noopener">Proceso (AP): Canadá confirma ciberataque y robo de datos en sitios gubernamentales</a></li>
  <li><a href="https://www.infobae.com/america/mundo/2026/12/01/carney-confirma-que-el-ciberataque-a-canada-comprometio-datos-gubernamentales-y-advierte-sobre-la-ia/" target="_blank" rel="noopener">Infobae: Carney confirma que el ciberataque comprometió datos gubernamentales</a></li>
  <li><a href="https://www.informador.mx/internacional/ciberataque-a-canada-roba-125-mil-archivos-gubernamentales-con-posible-uso-de-ia-20261201-0122.html" target="_blank" rel="noopener">El Informador (EFE): al menos 125 mil archivos, con posible uso de IA</a></li>
  <li><a href="https://ctvnews.ca/politics/article/carney-says-data-was-compromised-in-unauthorized-cyber-activity-on-government-networks" target="_blank" rel="noopener">CTV News: Carney says data was compromised in unauthorized cyber activity on government networks</a></li>
</ul>
`,
  },

  {
    slug: 'cisa-herramientas-ia-atacan-redes-gobierno-que-hacer-empresa',
    title: 'CISA: herramientas de IA ya atacan redes de gobierno',
    h1: 'CISA nombra las herramientas de IA con las que ya están atacando redes de gobierno en Estados Unidos',
    description:
      'La agencia de ciberseguridad de EE. UU. confirmó numerosos ataques con agentes de IA y nombró cinco herramientas. Qué cambia y qué hacer en tu empresa.',
    ogTitle: 'CISA nombra las herramientas de IA con las que ya están atacando redes de gobierno',
    ogDescription:
      'No inventan ataques nuevos: hacen los de siempre más rápido y contra más empresas. En algunos casos, de elegir al objetivo a tener acceso privilegiado pasaron menos de tres horas.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'canada-ciberataque-gobierno-robo-datos-ia-que-revisar-empresa.html', titulo: 'Canadá confirma ciberataque; sospechan uso de IA', desc: 'Qué pasó y qué revisar hoy en tu empresa.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'ia-google-anthropic-falla-18-anos-arranque-servidores.html', titulo: 'IA de Google y Anthropic halla falla de 18 años', desc: 'Por qué el parche tarda meses en llegar a tus servidores.' },
    ],
    contenido: `
<p>La agencia de ciberseguridad de Estados Unidos, CISA, confirmó esta semana que <strong>ha atendido "numerosos" ataques hechos con agentes de inteligencia artificial</strong> contra dependencias federales, gobiernos estatales y locales, y empresas de infraestructura crítica. Y publicó los nombres de las herramientas.</p>

<p>Hasta ahora, que los atacantes usaran IA era una sospecha que aparecía en cada incidente. Con este aviso ya es un hecho documentado por la autoridad, con nombre y apellido.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>El aviso:</strong> CISA publicó una alerta sobre lo que llama marcos ofensivos agénticos: programas que usan agentes de IA para automatizar las etapas de una intrusión.</li>
  <li><strong>Los nombres:</strong> la agencia menciona cinco: ARTEX, Cairn, PentAGI, HexStrike y Cyber Strike AI. Varias nacieron como herramientas abiertas para pruebas de seguridad.</li>
  <li><strong>El alcance:</strong> según el texto que citan The Record y The Register, a noviembre de 2026 CISA "ha observado y respondido a numerosos incidentes" con estas herramientas en agencias federales civiles, gobiernos estatales, locales y tribales, y organizaciones de infraestructura crítica.</li>
  <li><strong>La velocidad:</strong> The Register reporta que, según el FBI, algunos ataques con ARTEX llegaron a tener acceso privilegiado en menos de tres horas.</li>
  <li><strong>Quién las usa:</strong> Microsoft dijo que grupos respaldados por los gobiernos de China y Corea del Norte están entre quienes usan ARTEX, de acuerdo con The Register.</li>
  <li><strong>El contexto:</strong> el aviso llega la misma semana en que Canadá y Reino Unido reconocieron ataques a sus gobiernos con sospecha de uso de IA.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe</strong> que estas herramientas no inventan técnicas ni fallas nuevas. CISA lo dice así: permiten a los atacantes "operar a mayor velocidad y escala", con más organizaciones atacadas y más caminos probados en cada una.</li>
  <li><strong>Se sabe</strong> que explotan lo de siempre: programas sin actualizar, contraseñas sin segundo factor y cuentas con más permisos de los necesarios.</li>
  <li><strong>No se sabe</strong> cuántas dependencias fueron afectadas. Un vocero de CISA declinó dar el número, según The Record.</li>
  <li><strong>No se sabe</strong> cómo respondió la agencia a cada caso ni quién estuvo detrás; CISA no quiso dar más detalles, reporta The Register.</li>
  <li><strong>La fecha exacta varía según la fuente:</strong> The Register ubica la publicación el lunes 30 de noviembre y The Record el martes 1 de diciembre.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Ya no hay que ser un blanco importante.</strong> Si atacar es barato y automático, el atacante ya no escoge: prueba con todos. Una empresa mediana en México entra en la misma lista que una dependencia de gobierno.</li>
  <li><strong>El tiempo de reacción se acortó.</strong> Si entre elegir a la víctima y tener acceso privilegiado pasan menos de tres horas, revisar los sistemas una vez al mes ya no alcanza.</li>
  <li><strong>El atacante ya no necesita ser experto.</strong> El FBI describe que ARTEX permite a gente con poca preparación técnica operar contra muchos objetivos a la vez, según The Record.</li>
  <li><strong>Lo que te protege sigue siendo lo básico.</strong> Como las herramientas atacan las fallas conocidas, quien las tiene cerradas queda fuera de la primera ronda.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<p>CISA pidió tomar estas medidas "de inmediato". Aplican igual para una empresa:</p>

<ol>
  <li><strong>Reduce lo que tienes expuesto a internet.</strong> Portales viejos, accesos remotos y paneles de administración que nadie usa: se apagan o se esconden.</li>
  <li><strong>Actualiza primero lo de mayor riesgo:</strong> lo que da a internet y lo que tiene fallas que ya se están explotando.</li>
  <li><strong>Pon verificación en dos pasos resistente al phishing</strong> en correo, banca, CRM y administración. Una llave física o la app del proveedor, no el código por SMS.</li>
  <li><strong>Separa tus redes:</strong> que la computadora de recepción no pueda llegar al servidor de contabilidad.</li>
  <li><strong>Da a cada cuenta el permiso mínimo</strong> que necesita para trabajar y quita los de administrador que sobran.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>Las cinco medidas de CISA son controles que ISO 27001 ya pide de forma ordenada: inventario de activos, gestión de vulnerabilidades, control de accesos y segmentación, con responsables y revisiones periódicas. La diferencia entre tenerlos "más o menos" y tenerlos bajo un sistema es justo lo que una herramienta automática pone a prueba.</p>

<p>ISO/IEC 42001 cubre la otra mitad: los agentes de IA que tu propia empresa ya usa o va a usar. Qué pueden hacer por su cuenta, con qué accesos y quién los supervisa. Un agente con permisos de más es una puerta igual que una cuenta olvidada. En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días lo que tu empresa tiene expuesto, con accesos de solo lectura, y un reporte mensual que una persona revisa contigo: una hoja para Dirección en español llano y una hoja técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD, con el mismo precio en México y en Estados Unidos.</p>

<p>Además, los procesos de IA que implementamos en cada departamento se diseñan con criterio de ISO/IEC 42001 e ISO 27001: evaluación de riesgos, control de datos y responsables definidos. Si quieres saber cómo se vería en tu operación, empieza por <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a>.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://therecord.media/cisa-says-numerous-attacks-on-govs-artex-cairn-aofs" target="_blank" rel="noopener">The Record: CISA responding to 'numerous' AI attacks on federal, state agencies</a></li>
  <li><a href="https://www.theregister.com/security/2026/12/01/cisa-warns-of-numerous-ai-attacks-on-us-government-critical-infrastructure-systems/5313752" target="_blank" rel="noopener">The Register: CISA warns of numerous AI attacks on US government, critical infrastructure systems</a></li>
  <li><a href="https://www.theregister.com/security/2026/12/01/canada-joins-uk-european-commission-fesses-up-to-being-pwned-by-ai-enabled-attackers/5313677" target="_blank" rel="noopener">The Register: Canadá y Reino Unido reconocen ataques con sospecha de uso de IA</a></li>
</ul>
`,
  },

  {
    slug: 'nsa-ocho-tecnologicas-cifrado-poscuantico-acelerar-migracion',
    title: 'NSA y 8 tecnológicas: migra ya al cifrado poscuántico',
    h1: 'La NSA y ocho gigantes tecnológicos piden acelerar ya el cambio al cifrado poscuántico',
    description:
      'Amazon, Apple, Google, Microsoft, OpenAI y otras respaldaron el aviso de la NSA para migrar el cifrado. Qué se sabe, qué no y qué hacer en tu empresa.',
    ogTitle: 'La NSA y ocho gigantes tecnológicos piden acelerar ya el cambio al cifrado poscuántico',
    ogDescription:
      'El gobierno de EE. UU. dice que no hay una amenaza inmediata y generalizada, pero pide migrar de inmediato. El director de Cloudflare: "No lo ignoren".',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'anthropic-cifrado-poscuantico-que-hacer-en-tu-empresa.html', titulo: 'Anthropic y el cifrado poscuántico', desc: 'El hallazgo del lunes que abrió esta semana y qué hacer en tu empresa.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'cisa-herramientas-ia-atacan-redes-gobierno-que-hacer-empresa.html', titulo: 'CISA: herramientas de IA ya atacan redes de gobierno', desc: 'Las cinco herramientas que nombró la agencia y las medidas que pidió.' },
    ],
    contenido: `
<p>El miércoles 2 de diciembre, <strong>ocho de las empresas de tecnología más grandes del mundo publicaron un comunicado conjunto</strong> para pedir que las organizaciones cambien cuanto antes su cifrado a los nuevos estándares poscuánticos. Lo hicieron para respaldar un aviso de la NSA, la agencia de seguridad nacional de Estados Unidos, que pide acelerar esa migración "de inmediato".</p>

<p>El cifrado es lo que protege la banca en línea, el correo, las contraseñas y las firmas electrónicas. Que el gobierno de Estados Unidos y sus principales proveedores de tecnología salgan el mismo día a decir "cámbienlo ya" no es común.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>El comunicado:</strong> Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle dijeron que apoyan "firmemente" la guía del gobierno de Estados Unidos que pide adoptar los algoritmos poscuánticos del NIST y acelerar la migración lo antes posible. Son dos frases, sin detalles técnicos.</li>
  <li><strong>El aviso de la NSA:</strong> la agencia pidió a quienes operan sistemas de seguridad nacional y a sus proveedores acelerar de inmediato la transición al cifrado poscuántico, según reportan CNBC y Al Jazeera.</li>
  <li><strong>El motivo que dio:</strong> de acuerdo con el texto de la NSA que cita el criptógrafo Filippo Valsorda, empresas tecnológicas de frontera avisaron al gobierno, de forma responsable, de "descubrimientos recientes que afectan la seguridad de algunos sistemas criptográficos actualmente en uso".</li>
  <li><strong>El antecedente:</strong> el lunes, Anthropic informó que uno de sus modelos internos encontró la forma de resolver un problema matemático de décadas, importante para la criptografía, y dijo que el hallazgo no representa una amenaza inmediata para los sistemas actuales, según CNBC.</li>
  <li><strong>Las reacciones:</strong> el director de Cloudflare, Matthew Prince, escribió en X: "No lo ignoren. No lo subestimen", y agregó que todavía no pueden dar todos los detalles. Sundar Pichai, de Google, celebró que la industria se coordine para esta transición.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe</strong> que las autoridades no ven un riesgo inmediato. En un comunicado conjunto, la NSA, la oficina del director nacional de ciberseguridad y CISA dijeron que, según su evaluación actual, los avances recientes no representan "una amenaza inmediata y generalizada" para el cifrado.</li>
  <li><strong>Se sabe</strong> que aun así piden moverse rápido, y que los estándares a los que hay que migrar ya existen: el NIST los publicó en 2024.</li>
  <li><strong>No se sabe</strong> qué se descubrió exactamente. Ni la NSA ni las empresas lo han explicado, y Prince confirmó que todavía no pueden hacerlo.</li>
  <li><strong>No está confirmado</strong> qué sistemas quedan más débiles. Filippo Valsorda, criptógrafo independiente, deduce de las recomendaciones del aviso que el problema estaría en las curvas elípticas de 256 bits, muy usadas en internet, y que se trataría de un ataque con computadoras normales y no cuánticas. Él mismo lo presenta como una inferencia.</li>
  <li><strong>No está confirmado</strong> que alguien esté usando ya estos hallazgos para atacar.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Usas ese cifrado todos los días.</strong> Está en tu banca, tu correo, tu sitio web, tu VPN y la firma electrónica con la que facturas.</li>
  <li><strong>Lo que hoy se guarda se puede leer después.</strong> Alguien puede copiar ahora tus comunicaciones cifradas y abrirlas cuando el cifrado deje de resistir. Contratos, expedientes y datos de clientes con vida larga son los más expuestos.</li>
  <li><strong>La mayor parte del cambio la hacen tus proveedores.</strong> Google, Microsoft, Apple y Cloudflare lo van a entregar en actualizaciones. Pero solo te llega si tus equipos, servidores y programas están al día.</li>
  <li><strong>Lo que es tuyo, lo cambias tú.</strong> Servidores propios, sistemas hechos a la medida, equipos de red viejos y conexiones con proveedores no se actualizan solos.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de dónde usas cifrado:</strong> sitio web, correo, VPN, accesos remotos, respaldos, firma electrónica y conexiones con bancos y proveedores. El aviso de la NSA empieza por ese inventario.</li>
  <li><strong>Actualiza todo lo que puedas:</strong> navegadores, sistemas operativos, servidores y equipos de red. Las versiones recientes ya traen el intercambio de llaves híbrido que combina el método actual con el poscuántico.</li>
  <li><strong>Pregunta a tus proveedores</strong> de nube, hospedaje, correo y sistema administrativo en qué fecha tendrán cifrado poscuántico. Pídelo por escrito.</li>
  <li><strong>Ubica lo que no se puede actualizar:</strong> el servidor viejo, el sistema que ya nadie mantiene, el equipo sin soporte. Eso necesita un plan de reemplazo con fecha.</li>
  <li><strong>Identifica la información que debe seguir siendo secreta en cinco o diez años</strong> y dale prioridad.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 pide exactamente lo que este aviso obliga a hacer de prisa: saber qué activos tienes, qué controles criptográficos usa cada uno, quién es responsable y cómo se actualizan. La empresa que ya lleva ese inventario puede contestar en una tarde qué tiene que cambiar. La que no, primero tiene que averiguar qué tiene.</p>

<p>ISO/IEC 42001 atiende lo que hay detrás de la noticia: la IA ya encuentra cosas que cambian las reglas de la seguridad, y las empresas que la usan necesitan evaluar sus riesgos y definir quién supervisa. En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: qué versiones corres, qué quedó sin actualizar y qué cifrado ofrece cada servicio. Cada mes una persona revisa contigo el reporte, con una hoja para Dirección en español llano y una hoja técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD, con el mismo precio en México y en Estados Unidos.</p>

<p>Y si tu empresa ya usa o va a usar IA en sus procesos, en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> los diseñamos con criterio de ISO/IEC 42001 e ISO 27001: evaluación de riesgos, control de datos y responsables definidos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://openai.com/index/joint-statement-post-quantum-cryptography/" target="_blank" rel="noopener">OpenAI: Joint statement on transition to post-quantum cryptography</a></li>
  <li><a href="https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html" target="_blank" rel="noopener">CNBC: Tech giants urge post-quantum encryption after NSA cybersecurity warning</a></li>
  <li><a href="https://www.aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning" target="_blank" rel="noopener">Al Jazeera: Tech giants urge shift to post-quantum encryption after US gov't warning</a></li>
  <li><a href="https://words.filippo.io/nsa-advisory/" target="_blank" rel="noopener">Filippo Valsorda: What to Make of the NSA Advisory</a></li>
</ul>
`,
  },
  {
    slug: 'aws-ataques-sistemas-ia-800-por-ciento-que-hacer-empresa',
    title: 'AWS: ataques a sistemas de IA crecieron 800% en 2026',
    h1: 'AWS: los ataques contra sistemas de IA crecieron 800% en 2026 y el primero llegó en 87 segundos',
    description:
      'Amazon detectó que los intentos de hackear servidores de IA y MCP crecieron 800% este año. Qué pasó, qué se sabe y qué hacer si tu empresa usa agentes.',
    ogTitle: 'AWS: los ataques contra sistemas de IA crecieron 800% en 2026',
    ogDescription:
      'La IA ya es el blanco que más crece. Un agente autónomo hizo 94 acciones de intrusión en 12.7 minutos. Qué hacer en tu empresa.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'cisa-herramientas-ia-atacan-redes-gobierno-que-hacer-empresa.html', titulo: 'CISA: herramientas de IA ya atacan redes de gobierno', desc: 'Las cinco herramientas que nombró la agencia y las medidas que pidió.' },
      { slug: 'nsa-ocho-tecnologicas-cifrado-poscuantico-acelerar-migracion.html', titulo: 'NSA y 8 tecnológicas: migra ya al cifrado poscuántico', desc: 'Qué se sabe del aviso y qué hacer con el cifrado de tu empresa.' },
    ],
    contenido: `
<p>Amazon Web Services publicó el 3 de diciembre los hallazgos de MadPot, su red mundial de señuelos para atrapar atacantes. La conclusión, firmada por su directora de seguridad, Amy Herzog: <strong>los sistemas de inteligencia artificial se volvieron el blanco que más crece</strong> entre los ciberdelincuentes en 2026.</p>

<p>Si tu empresa ya tiene un chatbot, un agente de IA o un servidor que conecta un modelo con tus sistemas, esta noticia te toca directamente.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>El crecimiento:</strong> los intentos de explotar fallas conocidas en sistemas de IA crecieron alrededor de 800% entre el primer y el tercer trimestre de 2026. En el resto de las tecnologías que vigila AWS, el aumento fue de 80%.</li>
  <li><strong>Los números:</strong> según Infobae, que cita el informe, los intentos pasaron de unos 680,000 en el primer trimestre a 6.2 millones en el tercero.</li>
  <li><strong>La velocidad:</strong> el tiempo típico entre que se prende un sensor nuevo y llega el primer ataque contra IA bajó de 19.5 horas en 2024 a 107 minutos en 2026. El más rápido llegó a los 87 segundos.</li>
  <li><strong>Lo que buscan:</strong> servidores de modelos instalados por la propia empresa, pasarelas de modelos y servidores MCP, que conectan a los agentes con otras herramientas. Ahí suele haber llaves de la nube, acceso a datos y capacidad de cómputo que el atacante puede usar a costa de la víctima.</li>
  <li><strong>Agentes atacando:</strong> AWS registró un agente de IA que hizo 94 acciones de intrusión en 12.7 minutos contra uno de sus señuelos. También vio a un operador poner a un equipo de agentes a adivinar contraseñas, buscar puertos abiertos y armar fraudes con criptomonedas.</li>
  <li><strong>Instrucciones escondidas:</strong> detectó intentos de meter definiciones de herramientas falsas en servidores MCP para que un agente mandara credenciales a un servidor externo o creara un programa de secuestro de datos.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe</strong> que las cifras vienen de los sensores señuelo de AWS durante 12 meses, no de ataques a clientes. Miden cuánto y qué tan rápido buscan los atacantes, no cuántas empresas cayeron.</li>
  <li><strong>Se sabe</strong> que más del 70% de los ataques contra IA que vio AWS en 2026 eran nuevos en sus registros, y casi la mitad apuntaba a fallas publicadas este mismo año, según Infobae.</li>
  <li><strong>No está confirmado</strong> del todo que el ataque de los 94 pasos lo hizo un agente sin humano detrás: AWS lo evalúa así "con confianza moderada".</li>
  <li><strong>No hay evidencia</strong>, dice AWS, de que algún agente haya usado las herramientas falsas que intentaron plantar en sus señuelos.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Muchas pymes ya pusieron IA en línea sin revisar la seguridad.</strong> Un chatbot, un agente conectado al CRM o un servidor de pruebas que alguien dejó abierto es justo lo que estos atacantes encuentran en minutos.</li>
  <li><strong>El costo no es solo el robo de datos.</strong> Con una llave robada pueden usar modelos de IA y nube a tu nombre y la factura te llega a ti.</li>
  <li><strong>Los agentes obedecen lo que leen.</strong> Si una herramienta o documento trae instrucciones escondidas, el agente las puede seguir. Por eso importa de dónde salen las herramientas que conecta.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de tu IA:</strong> chatbots, agentes, servidores de modelos, servidores MCP, automatizaciones y las llaves de API que usa cada uno.</li>
  <li><strong>Nada de IA abierta a internet sin contraseña.</strong> AWS recomienda pedir autenticación en cada punto de acceso, incluso los internos, y no exponer servidores de modelos ni MCP sin protección.</li>
  <li><strong>Dale a cada agente solo los permisos que necesita</strong> y usa credenciales temporales en vez de llaves que nunca vencen.</li>
  <li><strong>Vigila el consumo:</strong> pon alertas si aparece un modelo nuevo, una región distinta o un pico de uso que nadie pidió.</li>
  <li><strong>Revisa las herramientas que usan tus agentes</strong> antes de conectarlas y después de cada actualización, y fija su versión.</li>
  <li><strong>Mete la IA a tus revisiones de vulnerabilidades,</strong> igual que tus servidores y tu sitio web.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 pide saber qué activos tienes, quién tiene acceso, qué permisos tiene cada cuenta y cómo se vigilan. Es lo que AWS recomienda para la IA: inventario, mínimo privilegio y monitoreo.</p>

<p>ISO/IEC 42001 se enfoca en la IA en sí: evaluar sus riesgos antes de ponerla a trabajar, definir quién la supervisa y qué puede hacer cada agente. En GH Specialist diseñamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> es nuestro servicio de ciberseguridad con IA. Agentes que revisan todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: servicios abiertos, versiones sin actualizar y puntos de acceso de IA sin protección. Cada mes una persona revisa contigo el reporte, con una hoja para Dirección en español llano y otra técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y si vas a poner agentes de IA en tu operación, en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> los desarrollamos e implementamos con accesos limitados, credenciales temporales y responsables definidos desde el primer día.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence" target="_blank" rel="noopener">Amazon: New AWS research shows that AI systems are the fastest-growing target for threat actors</a></li>
  <li><a href="https://www.infobae.com/tecno/2026/12/04/aws-advierte-que-ataques-contra-sistemas-de-ia-crecen-un-800-y-toma-87-segundos/" target="_blank" rel="noopener">Infobae: AWS advierte que ataques contra sistemas de IA crecieron 800% y solo toma 87 segundos</a></li>
  <li><a href="https://ppc.land/hacking-attempts-on-ai-software-rose-800-in-2026-aws-decoys-show/" target="_blank" rel="noopener">PPC Land: Hacking attempts on AI software rose 800% in 2026, AWS decoys show</a></li>
</ul>
`,
  },
  {
    slug: 'china-ia-artex-cia-fbi-que-hacer-empresa',
    title: 'Hackers ligados a China usaron IA contra la CIA y el FBI',
    h1: 'Hackers ligados a China habrían usado IA para entrar a sistemas de la CIA y el FBI',
    description:
      'The New York Times reporta que una herramienta de IA abierta, ARTEX, se usó contra la CIA, el FBI y Agricultura. Qué se sabe y qué hacer en tu empresa.',
    ogTitle: 'Hackers ligados a China habrían usado IA contra la CIA y el FBI',
    ogDescription:
      'Una herramienta de IA gratuita automatiza el ataque de punta a punta. Si llegó a la CIA, también puede llegar a tu empresa. Qué hacer esta semana.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'cisa-herramientas-ia-atacan-redes-gobierno-que-hacer-empresa.html', titulo: 'CISA: herramientas de IA ya atacan redes de gobierno', desc: 'Las cinco herramientas que nombró la agencia y las medidas que pidió.' },
      { slug: 'aws-ataques-sistemas-ia-800-por-ciento-que-hacer-empresa.html', titulo: 'AWS: ataques a sistemas de IA crecieron 800% en 2026', desc: 'Qué detectó Amazon en sus señuelos y qué hacer si tu empresa usa agentes.' },
    ],
    contenido: `
<p>The New York Times publicó el 4 de diciembre que funcionarios de Estados Unidos creen que hackers ligados a China usaron una herramienta de inteligencia artificial llamada <strong>ARTEX</strong> para entrar a sistemas de la CIA, del FBI y del Departamento de Agricultura.</p>

<p>Lo importante para una empresa no es el espionaje entre países. Es que la herramienta es gratuita, la puede descargar cualquiera y hace casi todo el ataque sola.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Los sistemas afectados:</strong> según Digital Trends, que retoma la investigación del Times, fueron un sistema no clasificado de análisis de inteligencia que usa la CIA, el Centro Nacional de Información Criminal del FBI y el Departamento de Agricultura.</li>
  <li><strong>La herramienta:</strong> ARTEX es un sistema de pruebas de penetración manejado por agentes de IA. Microsoft explica que un usuario de GitHub lo publicó como código abierto en julio de 2026, con la interfaz en chino. Su autor lo retiró en octubre, pero siguen circulando copias.</li>
  <li><strong>Cómo trabaja:</strong> el atacante solo define el objetivo. Varios agentes de IA se reparten el trabajo: investigan, planean, atacan y redactan el reporte. Puede usar casi cualquier modelo de lenguaje y, si uno falla, cambia a otro.</li>
  <li><strong>La velocidad:</strong> Microsoft dice que ARTEX puede pasar del reconocimiento a tener acceso privilegiado y persistente en una organización "en cuestión de minutos". En un caso, un agente pasó de buscar llaves secretas en GitHub a sacar datos de una bóveda de Azure en cinco minutos.</li>
  <li><strong>Quién la usa:</strong> Microsoft identificó a seis grupos, patrocinados por gobiernos o con fines de lucro, que ya la integraron a sus herramientas, entre ellos Salt Typhoon.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe</strong>, por Microsoft, qué es ARTEX, cómo funciona y que varios grupos de ataque ya la usan.</li>
  <li><strong>No está confirmado</strong> quién estuvo detrás de los ataques a las agencias. Los funcionarios "creen" que fueron hackers afiliados a China. La embajada china rechazó lo que llamó acusaciones con motivación política.</li>
  <li><strong>No se sabe</strong> qué tanto daño hubo ni si robaron información sensible, según el reporte.</li>
  <li><strong>No hemos podido leer</strong> directamente el artículo del Times; los detalles de las agencias vienen de la nota de Digital Trends que lo cita.</li>
  <li><strong>Microsoft aclara</strong> que ARTEX no trae técnicas nuevas: usa herramientas y fallas conocidas. Lo nuevo es que las encadena sin que un experto tenga que estar detrás.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>El atacante ya no necesita saber mucho.</strong> Con una herramienta así, una sola persona puede lanzar ataques contra cientos de empresas a la vez. Las pymes dejan de ser "muy chicas para que les interese a alguien".</li>
  <li><strong>Ataca lo que todos tenemos en internet:</strong> sitios web, formularios, portales de clientes, cuentas de Microsoft 365 y nubes. Microsoft dice que está hecha sobre todo para encontrar fallas en aplicaciones web.</li>
  <li><strong>Los minutos cuentan.</strong> Si el ataque toma minutos y tu equipo revisa una vez al mes, el atacante ya se fue cuando te das cuenta.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de todo lo que tienes expuesto a internet:</strong> sitios, subdominios, portales, paneles de administración, servidores de prueba y accesos remotos.</li>
  <li><strong>Actualiza tu sitio y sus complementos</strong>, sobre todo formularios, carga de archivos y pantallas de inicio de sesión, que es lo que más busca esta herramienta.</li>
  <li><strong>Activa la verificación en dos pasos</strong> en Microsoft 365, Google Workspace, la nube y cualquier panel, sin excepciones para directivos.</li>
  <li><strong>Saca las contraseñas y llaves del código.</strong> Revisa que no haya claves de API ni contraseñas en repositorios de GitHub, documentos compartidos o archivos de configuración.</li>
  <li><strong>Pide a tu proveedor de TI</strong> alertas automáticas de inicios de sesión raros y bloqueo de cuentas tras intentos fallidos.</li>
  <li><strong>Revisa a tus proveedores con acceso a tus sistemas.</strong> Varios de estos grupos entran por la empresa de software o soporte que ya tiene la puerta abierta.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 pide inventario de activos, control de accesos, gestión de vulnerabilidades y monitoreo. Es exactamente lo que frena un ataque automatizado: si no sabes qué tienes en internet, no puedes protegerlo.</p>

<p>ISO/IEC 42001 se enfoca en la IA: evaluar los riesgos de los agentes antes de ponerlos a trabajar y definir qué puede hacer cada uno. Hoy la IA está de los dos lados, en el ataque y en tu operación. En GH Specialist diseñamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> usa agentes de IA a tu favor: revisan todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura, y avisan de servicios abiertos, versiones sin actualizar y accesos sin protección antes de que los encuentre una herramienta como ARTEX. Cada mes una persona revisa contigo el reporte, con una hoja para Dirección en español llano y otra técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y si vas a meter agentes de IA a tu operación, en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> los desarrollamos e implementamos con accesos limitados y responsables definidos desde el primer día.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.digitaltrends.com/computing/china-linked-hackers-ai-cia-fbi-breaches/" target="_blank" rel="noopener">Digital Trends: China is already using AI to break into top US agencies like CIA and FBI, says report</a></li>
  <li><a href="https://www.nytimes.com/2026/12/04/us/politics/ai-china-computer-security.html" target="_blank" rel="noopener">The New York Times (investigación original del 4 de diciembre)</a></li>
  <li><a href="https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/" target="_blank" rel="noopener">Microsoft Threat Intelligence: What defenders need to know about ARTEX</a></li>
</ul>
`,
  },
  {
    slug: 'openai-astra-zero-energy-hackeo-red-cinco-horas-que-hacer-empresa',
    title: 'IA de OpenAI hackeó sola una red blindada en 5 horas',
    h1: 'Una IA de OpenAI hackeó sola la red de prueba más difícil del Reino Unido en 5 horas',
    description:
      'El AI Security Institute del Reino Unido confirmó que GPT-6.2 Astra entró sola a una red empresarial blindada en 5 h 18 min por unos $50 USD. Qué significa.',
    ogTitle: 'Una IA de OpenAI hackeó sola una red blindada en 5 horas',
    ogDescription:
      'A expertos humanos les tomó 5 meses construir esa red. La IA la resolvió en 12 de 12 intentos. Qué se sabe y qué hacer en tu empresa esta semana.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
      { slug: 'china-ia-artex-cia-fbi-que-hacer-empresa.html', titulo: 'Hackers ligados a China usaron IA contra la CIA y el FBI', desc: 'ARTEX, la herramienta gratuita que automatiza el ataque de punta a punta.' },
      { slug: 'cisa-herramientas-ia-atacan-redes-gobierno-que-hacer-empresa.html', titulo: 'CISA: herramientas de IA ya atacan redes de gobierno', desc: 'Las cinco herramientas que nombró la agencia y las medidas que pidió.' },
    ],
    contenido: `
<p>El AI Security Institute (AISI) del gobierno británico publicó que dos modelos de OpenAI, <strong>GPT-6 Astra</strong> y <strong>GPT-6.2 Astra</strong>, lograron entrar solos a "Zero Energy", la red de prueba más difícil que ha construido. El más rápido lo hizo en <strong>5 horas y 18 minutos</strong>, con un costo estimado de cómputo de unos <strong>$50 USD</strong>.</p>

<p>El director del instituto, Henry de Zoete, lo resumió así en The Guardian: "Esperábamos que esta prueba aguantara mucho más tiempo".</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>La prueba:</strong> Zero Energy simula la red de computadoras de una empresa ficticia que hace investigación comercial confidencial. AISI la diseñó con el Centro Nacional de Ciberseguridad británico (NCSC) y le tomó cinco meses construirla y asegurarla.</li>
  <li><strong>Blindada a propósito:</strong> a diferencia de pruebas anteriores, no tiene un camino de ataque "sembrado". Trae autenticación reforzada, estaciones dedicadas para cuentas con privilegios y tráfico interno firmado o cifrado.</li>
  <li><strong>Los resultados:</strong> GPT-6.2 Astra la resolvió en sus 12 intentos. GPT-6 Astra, en los 11 que terminaron (el número 12 se cortó por una falla de infraestructura). Un modelo anterior, GPT-5.6 Sol, no la resolvió ninguna vez.</li>
  <li><strong>El costo:</strong> el costo mediano por intento exitoso fue de $168 USD para GPT-6.2 Astra y $429 USD para GPT-6 Astra.</li>
  <li><strong>La clasificación:</strong> AISI dice que estos resultados respaldan la evaluación de OpenAI de que ambos modelos alcanzan su nivel de capacidad cibernética "Crítico": con solo una meta general, el modelo puede diseñar y ejecutar un ataque completo y nuevo contra un objetivo protegido.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Las condiciones fueron favorables para la IA:</strong> los modelos se probaron con sus candados de ciberseguridad apagados, sin internet, en una red más chica que la de la mayoría de las empresas, sin nube, sin usuarios reales y sin un equipo de seguridad vigilando y respondiendo.</li>
  <li><strong>Hubo un error de configuración:</strong> AISI reconoce que una falla le dio a los modelos más acceso a sistemas internos desde el inicio, aunque sin contraseñas.</li>
  <li><strong>No fue un ataque real.</strong> Nadie fue hackeado; es una evaluación de laboratorio. Tampoco hubo una comparación directa contra un equipo humano: los cinco meses son lo que tardó construir la red, no lo que tardaría un hacker en romperla.</li>
  <li><strong>AISI lo llama "un piso, no un techo":</strong> con más tiempo o mejores instrucciones, los modelos probablemente rinden más. El instituto dice que sus nuevas pruebas pueden quedar superadas antes de terminarlas y que evaluará modelos de otros laboratorios.</li>
  <li><strong>La fecha:</strong> AISI publicó los resultados el 1 de diciembre y la noticia siguió circulando en medios toda la semana.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>El costo del ataque se desplomó.</strong> Si entrar a una red empresarial bien protegida cuesta $50 a $170 USD en cómputo, atacar a cientos de empresas medianas deja de ser caro.</li>
  <li><strong>La red de prueba se parece a la tuya, pero mejor protegida.</strong> La mayoría de las empresas en México no tiene estaciones dedicadas para administradores ni tráfico interno cifrado. Si la IA rompe una red blindada, una red normal aguanta menos.</li>
  <li><strong>Lo que marcó la diferencia en la prueba fue la falta de defensores.</strong> No había nadie vigilando. Esa es justo la situación de muchas pymes: nadie revisa los registros hasta que algo truena.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Revisa quién vigila tu red y cada cuánto.</strong> Si la respuesta es "nadie" o "cuando falla algo", ese es el primer hueco.</li>
  <li><strong>Separa las cuentas de administrador</strong> de las cuentas de uso diario, y que nadie revise el correo con una cuenta con privilegios.</li>
  <li><strong>Activa la verificación en dos pasos</strong> en correo, nube, VPN y paneles, sin excepciones para directivos.</li>
  <li><strong>Pide a tu proveedor de TI la lista de configuraciones de router, firewall y accesos remotos</strong> y que te diga cuándo se revisaron por última vez. En la prueba, un solo error de configuración le facilitó el trabajo a la IA.</li>
  <li><strong>Actualiza lo que está expuesto a internet:</strong> sitio, portales, VPN y equipos de red.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 pide control de accesos, gestión de configuraciones, gestión de vulnerabilidades y monitoreo continuo. Son exactamente las capas que la prueba de AISI mostró como decisivas: la configuración equivocada facilitó la entrada y la falta de monitoreo dejó trabajar al atacante sin interrupciones.</p>

<p>ISO/IEC 42001 se enfoca en usar la IA con control: evaluar sus riesgos, limitar lo que puede hacer cada agente y tener responsables. Si la IA ya puede atacar sola, también hay que poner reglas a la IA que trabaja dentro de tu empresa. En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> pone agentes de IA de tu lado: revisan todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura, y avisan de servicios abiertos, versiones sin actualizar, configuraciones riesgosas y accesos sin protección. Cada mes una persona revisa contigo el reporte, con una hoja para Dirección en español llano y otra técnica para tu equipo de TI o tu proveedor.</p>

<p>Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y si vas a meter agentes de IA a tu operación, en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos esos procesos con accesos limitados y responsables definidos desde el primer día, para bajar costos y tiempos sin abrir huecos nuevos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date" target="_blank" rel="noopener">AI Security Institute: GPT-6 Astra and GPT-6.2 Astra solve Zero Energy, our hardest cyber range to date</a></li>
  <li><a href="https://www.aol.co.uk/articles/openai-frontier-model-cracks-uk-180721000.html" target="_blank" rel="noopener">The Guardian (vía AOL): OpenAI frontier model cracks UK's most sophisticated cyber-test in five hours</a></li>
  <li><a href="https://forklog.com/en/openais-gpt-6-2-astra-completes-aisis-toughest-cyber-range-in-five-hours-for-50/" target="_blank" rel="noopener">ForkLog: OpenAI's GPT-6.2 Astra completes AISI's toughest cyber range in five hours for $50</a></li>
</ul>
`,
  },
  {
    slug: 'nsa-frena-ia-criptografia-google-openai-anthropic-pausan-que-hacer-empresa',
    title: 'La NSA frena a la IA que encontró fallas en el cifrado',
    h1: 'La NSA frena a la IA que encontró fallas en el cifrado: Google, OpenAI y Anthropic pausaron su investigación',
    description:
      'Según Reuters, la NSA evalúa limitar la investigación de cifrado con IA y Google, OpenAI y Anthropic ya la pausaron. Qué se sabe y qué hacer en tu empresa.',
    ogTitle: 'La NSA frena a la IA que encontró fallas en el cifrado de internet',
    ogDescription:
      'OpenAI y Anthropic dicen que sus modelos hallaron debilidades en parte del cifrado de internet. La NSA quiere ver primero esos hallazgos. Qué hacer.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'nsa-ocho-tecnologicas-cifrado-poscuantico-acelerar-migracion.html', titulo: 'NSA y 8 tecnológicas: migra ya al cifrado poscuántico', desc: 'El aviso del miércoles que abrió esta historia.' },
      { slug: 'anthropic-cifrado-poscuantico-que-hacer-en-tu-empresa.html', titulo: 'Anthropic y el cifrado poscuántico', desc: 'Qué se sabe, qué no está confirmado y qué revisar en tu empresa.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>La Agencia de Seguridad Nacional de Estados Unidos (NSA) evalúa poner límites a la investigación de cifrado hecha con inteligencia artificial, según publicó Reuters el domingo 6 de diciembre con base en dos personas que conocen el tema. Al mismo tiempo, <strong>Google, OpenAI y Anthropic ya pausaron ese trabajo</strong> a petición de la propia agencia.</p>

<p>Es el capítulo más reciente de una semana en la que las empresas de IA admitieron que sus modelos encontraron debilidades en parte del cifrado que protege internet.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Lo que evalúa la NSA:</strong> exigir autorizaciones de seguridad del gobierno (security clearances) a quienes hagan trabajo sensible de criptografía en la industria de IA, limitar la capacidad de los usuarios comerciales de IA para buscar fallas en algoritmos de cifrado y tener una "primera mirada" a cualquier hallazgo importante antes de que se publique. Reuters dice que la agencia ya compartió estas propuestas con las empresas.</li>
  <li><strong>Las pausas:</strong> según las fuentes de Reuters, Google frenó su investigación de criptografía en noviembre y Anthropic está en pausa desde octubre. The Information había reportado antes que OpenAI también pausó, y The New York Times, que esas pausas fueron a petición de la NSA.</li>
  <li><strong>Lo que dijeron OpenAI y Anthropic:</strong> en un comunicado del sábado afirmaron que sus modelos encontraron debilidades en parte de la criptografía de internet, que no es una amenaza inmediata para el público y que restringieron a sus modelos internos y públicos para que no busquen nuevas debilidades. También advirtieron que frenar la investigación legítima no impedirá que otros países lleguen a lo mismo.</li>
  <li><strong>El antecedente:</strong> el miércoles, la NSA y empresas de tecnología avisaron que uno o más protocolos de cifrado importantes eran más débiles de lo que se creía. Según Reuters, eso llevó a Google y a Mozilla a acelerar su paso a formas de cifrado más avanzadas, y el bitcoin cayó con fuerza.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>No se sabe qué sistemas de cifrado están afectados.</strong> Las empresas no lo han dicho.</li>
  <li><strong>No está confirmado si las propuestas de la NSA serán reglas formales</strong>, cómo se aplicarían ni qué dependencia las vigilaría. Reuters no lo pudo determinar.</li>
  <li><strong>Nadie ha comentado oficialmente.</strong> La NSA, OpenAI, Anthropic y Google no respondieron a Reuters.</li>
  <li><strong>Lo que sí reportan medios especializados:</strong> Decrypt cita al Financial Times diciendo que los hallazgos recientes no rompieron RSA-2048, uno de los cifrados más usados. Es un reporte de prensa, no una declaración de las empresas.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Tu empresa usa ese cifrado todos los días.</strong> El candado del navegador, la conexión a tu banco, la VPN y el correo dependen de protocolos como los que se mencionan. Si se debilitan, los proveedores van a actualizar, y hay que estar listos para seguirles el paso.</li>
  <li><strong>Los cambios llegan por actualizaciones.</strong> Google y Mozilla ya están moviéndose. Los equipos y sistemas que no se actualizan son los que se quedan con el cifrado viejo.</li>
  <li><strong>Que lo pausen en EE. UU. no significa que nadie más lo esté haciendo.</strong> Las propias empresas de IA lo dijeron: otros laboratorios en otros países pueden llegar a los mismos hallazgos.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz un inventario de dónde usas cifrado:</strong> sitio web, VPN, correo, accesos remotos, sistemas de facturación y respaldos.</li>
  <li><strong>Actualiza navegadores, sistemas operativos y equipos de red.</strong> Los cambios de cifrado van a llegar ahí primero.</li>
  <li><strong>Pide a tu proveedor de TI y a tu hosting que te digan qué versiones de TLS y qué algoritmos usan</strong>, y si tienen plan para cifrado poscuántico.</li>
  <li><strong>Revisa equipos viejos que ya no reciben actualizaciones</strong>, como routers, cámaras y servidores, y define cuándo se reemplazan.</li>
  <li><strong>Protege los respaldos con cifrado actualizado</strong> y guárdalos aparte, por si mañana alguno de esos algoritmos deja de ser seguro.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 pide una política de criptografía: saber qué cifrado usas, dónde y cómo se gestionan las llaves, y revisarlo cuando cambia el riesgo. Esta semana el riesgo cambió.</p>

<p>ISO/IEC 42001 se enfoca en usar la IA con control: evaluar qué puede hacer cada modelo y poner límites. Es justo lo que hicieron OpenAI y Anthropic al restringir a sus propios modelos. En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> revisa todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: certificados, versiones de TLS, servicios abiertos, equipos sin actualizar y configuraciones riesgosas. Cada mes una persona revisa contigo el reporte, con una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor, así sabes qué actualizar primero cuando cambien las reglas del cifrado.</p>

<p>Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y si tu empresa va a usar IA en su operación, en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos esos procesos con accesos limitados y responsables definidos, para bajar costos y tiempos sin abrir huecos nuevos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html" target="_blank" rel="noopener">CNBC (Reuters): NSA is weighing restrictions on AI-powered cryptography work</a></li>
  <li><a href="https://decrypt.co/384661/nsa-weighs-security-clearances-for-ai-cryptography-research-report" target="_blank" rel="noopener">Decrypt: NSA weighs security clearances for AI cryptography research</a></li>
  <li><a href="https://www.theblock.co/news/regulation/2026-12-06-nsa-weighs-restrictions-on-ai-powered-cryptography-research-as-google-openai-and-anthropic-pause-work-reuters-450823" target="_blank" rel="noopener">The Block: NSA weighs restrictions on AI-powered cryptography research as Google, OpenAI and Anthropic pause work</a></li>
</ul>
`,
  },
  {
    slug: 'bcg-ia-propia-empresas-manipulada-que-hacer',
    title: 'BCG: 1 de cada 5 empresas ya sufrió ataques a su IA',
    h1: 'BCG: una de cada cinco empresas ya vio manipulada su propia IA. Qué hacer en la tuya',
    description:
      'Encuesta de BCG a 1,000 directivos: 21% ya vio manipulada su IA y 32% tuvo fugas de datos por sus herramientas de IA. Qué significa y qué hacer.',
    ogTitle: 'BCG: los atacantes ya van contra la IA de las empresas',
    ogDescription:
      '21% de las empresas ya vio manipulada su propia IA y 88% encontró empleados usando IA no autorizada. Qué revisar esta semana en tu empresa.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'aws-ataques-sistemas-ia-800-por-ciento-que-hacer-empresa.html', titulo: 'AWS: ataques a sistemas de IA crecieron 800%', desc: 'El otro dato de la semana sobre ataques a la IA de las empresas.' },
      { slug: 'nsa-frena-ia-criptografia-google-openai-anthropic-pausan-que-hacer-empresa.html', titulo: 'La NSA frena a la IA que encontró fallas en el cifrado', desc: 'Qué se sabe y qué hacer en tu empresa.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Boston Consulting Group (BCG) publicó este 8 de diciembre una encuesta a 1,000 directivos de empresas de todo el mundo con un titular claro: <strong>los atacantes encontraron un nuevo blanco, la inteligencia artificial de las propias empresas</strong>. Una de cada cinco ya vio manipulados sus sistemas de IA.</p>

<h2>Qué pasó</h2>

<p>Según el comunicado de BCG y su reporte "AI Cybersecurity Risks and Defenses":</p>

<ul>
  <li><strong>21%</strong> de las organizaciones ya enfrentó manipulación de sus propios sistemas de IA, por ejemplo con inyección de instrucciones (prompt injection) o envenenamiento de datos.</li>
  <li><strong>32%</strong> tuvo exposición de datos sensibles a través de sus propias herramientas de IA o de los flujos de datos que las alimentan.</li>
  <li><strong>59%</strong> dice que los ataques exitosos contra su empresa aumentaron en los últimos 12 meses y <strong>80%</strong> que son más sofisticados.</li>
  <li><strong>88%</strong> encontró empleados usando herramientas de IA que la empresa no aprobó.</li>
  <li><strong>84%</strong> espera que las capacidades de ataque con IA más avanzadas de hoy se usen contra empresas como la suya en menos de un año.</li>
  <li>Solo <strong>16%</strong> tiene un programa activo y con presupuesto contra ataques hechos con IA (el año pasado era 6%).</li>
</ul>

<p>BCG compara a las empresas mejor preparadas contra las del promedio: 94% tiene un inventario de toda la IA que usa (contra 75%), 67% ya probó la mayoría de sus controles de seguridad de IA (contra 31%) y 57% tiene una forma financiada y operativa de apagar un sistema de IA en marcha (contra 27%).</p>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> el tamaño de la encuesta (1,000 directivos), la fecha y las cifras de arriba, tomadas del comunicado de BCG y de medios que lo reportaron.</li>
  <li><strong>No se sabe:</strong> el comunicado no desglosa resultados por país, industria ni tamaño de empresa. No hay cifra específica para México.</li>
  <li><strong>Ojo con mezclar datos:</strong> en 2025 BCG reportó otra medición (60% de empresas que pudieron haber sufrido un ataque con IA). Es otra pregunta y no se debe sumar con la de este año.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Tu equipo ya usa IA, la hayas aprobado o no.</strong> Si 88% de las empresas grandes encontró IA no autorizada, en una pyme sin políticas la cifra difícilmente es menor. Cada documento pegado en un chatbot gratuito puede ser información que sale de tu control.</li>
  <li><strong>El chatbot de WhatsApp o el agente que contesta a tus clientes también se ataca.</strong> Con inyección de instrucciones un tercero puede intentar que tu asistente revele datos, dé precios equivocados o haga algo que no debe.</li>
  <li><strong>El problema no es usar IA, es usarla sin control.</strong> Las empresas mejor preparadas saben dónde corre su IA, qué puede tocar y cómo apagarla.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz el inventario:</strong> qué herramientas de IA usa cada área, con qué cuentas y qué datos les meten. Incluye la IA que viene dentro del software que ya pagas.</li>
  <li><strong>Define qué IA está permitida</strong> y con qué datos. Prohíbe subir contratos, nóminas o bases de clientes a cuentas personales gratuitas.</li>
  <li><strong>Limita lo que puede hacer cada asistente o agente:</strong> accesos de solo lectura cuando se pueda y nada de mover dinero o borrar información sin que una persona lo apruebe.</li>
  <li><strong>Prueba tus asistentes</strong> con intentos de engaño antes de que lo haga un tercero.</li>
  <li><strong>Ten un botón de apagado</strong> y una persona responsable de la seguridad de la IA en tu empresa.</li>
</ol>

<p>Son, en versión pyme, los cuatro pasos que recomienda BCG: verla, probarla, poder detenerla y que alguien sea responsable.</p>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO/IEC 42001 es la norma del sistema de gestión de inteligencia artificial: pide justo lo que separa a las empresas mejor preparadas de la encuesta, un inventario de la IA, evaluación de riesgos e impacto, responsables definidos y controles que se revisan. ISO 27001 cubre la seguridad de la información: quién accede a qué datos y cómo se protegen, incluidos los que se le dan a una IA.</p>

<p>En GH Specialist diseñamos los procesos con IA con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura, y cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/gobernanza-ia-iso-42001.html">el diagnóstico y gobernanza de IA con ISO/IEC 42001</a> y <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos los procesos con IA de cada departamento con inventario, permisos limitados y responsables desde el primer día, para bajar costos y tiempos sin abrir huecos nuevos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.bcg.com/press/8december2026-attackers-new-target-organizations-ai" target="_blank" rel="noopener">BCG: Attackers Have Found a New Target: Organizations' Own AI (comunicado, 8 dic 2026)</a></li>
  <li><a href="https://www.bcg.com/publications/2026/ai-cybersecurity-risks-and-defenses" target="_blank" rel="noopener">BCG: AI Cybersecurity Risks and Defenses for Companies (reporte)</a></li>
  <li><a href="https://runtimewire.com/article/bcg-one-in-five-companies-own-ai-manipulated" target="_blank" rel="noopener">Runtime Wire: One in five surveyed organizations reported AI manipulation, BCG finds</a></li>
</ul>
`,
  },
  {
    slug: 'nestle-hackers-piden-80-millones-dolares-que-hacer-empresa',
    title: 'Hackers piden 80 mdd a Nestlé: qué hacer en tu empresa',
    h1: 'Hackers dicen haber robado 51 GB a Nestlé y piden 80 millones de dólares. Qué hacer en tu empresa',
    description:
      'Nestlé investiga un posible ciberataque: un grupo dice tener 360,000 archivos y pide 80 mdd en cripto. Qué se sabe y qué revisar en tu empresa.',
    ogTitle: 'Nestlé investiga un posible robo de datos y una extorsión de 80 mdd',
    ogDescription:
      'El grupo Emperador dice tener 51 GB de archivos de Nestlé y dio plazo hasta cerca del 26 de diciembre. Qué se sabe, qué no y qué hacer en tu empresa.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'bcg-ia-propia-empresas-manipulada-que-hacer.html', titulo: 'BCG: 1 de cada 5 empresas ya sufrió ataques a su IA', desc: 'La encuesta de la semana sobre ataques a la IA de las empresas.' },
      { slug: 'aws-ataques-sistemas-ia-800-por-ciento-que-hacer-empresa.html', titulo: 'AWS: ataques a sistemas de IA crecieron 800%', desc: 'Otro dato de la semana sobre ataques a empresas.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Nestlé, la empresa de alimentos más grande del mundo, confirmó que <strong>investiga "indicios de un incidente de ciberseguridad"</strong> después de que un grupo de hackers dijo haberle robado información y le pidió <strong>80 millones de dólares</strong> en criptomonedas para no publicarla. La noticia la dio la agencia AFP el 7 de diciembre de 2026 y la retomaron Bloomberg y otros medios.</p>

<h2>Qué pasó</h2>

<ul>
  <li>Un grupo que se hace llamar <strong>Emperador</strong> dijo el domingo 6 de diciembre que tiene unos <strong>360,000 archivos, 51 GB</strong> de información de Nestlé, y publicó muestras.</li>
  <li>Pide <strong>80 millones de dólares</strong> pagaderos en Bitcoin o Monero y puso una cuenta regresiva de 20 días: amenaza con publicar los datos <strong>alrededor del 26 de diciembre</strong>.</li>
  <li>Nestlé dijo que contrató a expertos externos en ciberseguridad para evaluar "la naturaleza y el alcance" del incidente y que, por ahora, <strong>no ha identificado impacto en sus operaciones</strong>, que siguen normales.</li>
  <li>Según Decrypt, que cita a Bloomberg, al mismo grupo se le atribuye el ataque a Holcim del mes pasado.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> que Nestlé investiga, que contrató especialistas externos y que dice que su operación sigue normal. Las cifras del robo y del rescate son lo que afirma el grupo, reportado por los sitios de monitoreo FrenchBreaches y Cyberattaque.org.</li>
  <li><strong>No se sabe:</strong> si el robo es real ni de qué tamaño. Los propios sitios de monitoreo dicen que la reclamación está por confirmarse y que hay que tomarla con cautela. Tampoco se sabe qué datos serían (clientes, empleados, proveedores) ni si Nestlé piensa negociar.</li>
  <li><strong>No hay información</strong> de que la filial de México esté afectada.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>El negocio de los hackers ya no es solo cifrar tus equipos, es robar y amenazar con publicar.</strong> Aunque tu operación siga funcionando, la extorsión llega igual: contratos, nóminas, listas de clientes y precios en manos de otros.</li>
  <li><strong>Si le pasa a una empresa con equipos de seguridad propios, a una pyme sin vigilancia le puede pasar más fácil.</strong> Y a ti no te van a pedir 80 millones: te van a pedir una cifra que duela pero que se pueda pagar.</li>
  <li><strong>Eres proveedor o cliente de alguien.</strong> Cuando roban a una empresa grande, también salen los correos, cotizaciones y datos de sus proveedores. Tu información puede estar en un robo que no fue a ti.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Revisa qué tienes expuesto a internet:</strong> accesos remotos, paneles de administración, correos y contraseñas filtradas de tu dominio.</li>
  <li><strong>Activa la verificación en dos pasos</strong> en correo, banca, nube y en cualquier acceso remoto, empezando por Dirección y Administración.</li>
  <li><strong>Ten respaldos fuera de tu red</strong> y prueba que se pueden restaurar. Un respaldo que nunca se probó no es respaldo.</li>
  <li><strong>Separa la información delicada:</strong> quién puede ver nóminas, contratos y bases de clientes, y quién no.</li>
  <li><strong>Escribe qué harías si mañana te llega una extorsión:</strong> a quién llamas, quién decide, cómo avisas a clientes y qué dice la ley de protección de datos.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información: obliga a saber qué información tienes, quién accede a ella, cómo se respalda y qué se hace ante un incidente. Es justo lo que decide si un robo como este se queda en un susto o se vuelve una crisis. ISO/IEC 42001 hace lo mismo con la inteligencia artificial: qué IA usa la empresa, con qué datos y con qué controles, para que la IA no se vuelva otra puerta de salida de información.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: puertos abiertos, contraseñas filtradas, correos falsos a nombre de tu dominio y fallas conocidas. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/gobernanza-ia-iso-42001.html">el diagnóstico y gobernanza de IA con ISO/IEC 42001</a> y <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con permisos limitados y responsables desde el primer día, para bajar costos y tiempos sin abrir huecos nuevos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.bnnbloomberg.ca/business/company-news/2026/12/07/nestle-probing-possible-cyberattack-after-hackers-demand-us80m/" target="_blank" rel="noopener">BNN Bloomberg (AFP): Hackers demand US$80M after possible cyberattack on Nestlé (7 dic 2026)</a></li>
  <li><a href="https://www.cp24.com/news/world/2026/12/07/nestle-probing-possible-cyberattack-after-hackers-demand-us80m/" target="_blank" rel="noopener">CP24 (AFP): Nestlé probing possible cyberattack after hackers demand US$80M</a></li>
  <li><a href="https://decrypt.co/384761/nestle-probes-breach-hackers-demand-80-million-bitcoin-monero" target="_blank" rel="noopener">Decrypt: Nestlé Probes Breach as Hackers Demand $80 Million in Bitcoin or Monero</a></li>
</ul>
`,
  },
  {
    slug: 'ataques-ia-sistemas-desempleo-17-estados-eeuu-que-hacer-empresa',
    title: 'Ataques con IA tumban portales en 17 estados de EE.UU.',
    h1: 'Ataques que se sospecha usan IA golpean los sistemas de desempleo de 17 estados de EE.UU. Qué hacer en tu empresa',
    description:
      'Al menos 17 estados de EE.UU. sufrieron ataques a sus sistemas de desempleo y 7 apagaron sus portales. Qué se sabe, qué no y qué revisar en tu empresa.',
    ogTitle: 'Ataques que se atribuyen a la IA golpean 17 sistemas estatales de desempleo en EE.UU.',
    ogDescription:
      'Desde el 4 de diciembre, al menos 7 estados apagaron sus portales de desempleo. Hay investigación criminal. Qué se sabe, qué no y qué hacer en tu empresa.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'nestle-hackers-piden-80-millones-dolares-que-hacer-empresa.html', titulo: 'Hackers piden 80 mdd a Nestlé: qué hacer en tu empresa', desc: 'La extorsión de la semana a una empresa global.' },
      { slug: 'aws-ataques-sistemas-ia-800-por-ciento-que-hacer-empresa.html', titulo: 'AWS: ataques a sistemas de IA crecieron 800%', desc: 'Otro dato de la semana sobre ataques a empresas.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Desde el viernes 4 de diciembre de 2026, los sistemas de seguro de desempleo de <strong>al menos 17 estados de Estados Unidos</strong> han recibido ataques informáticos, y <strong>al menos 7 tuvieron que apagar sus portales</strong>. Un funcionario de un estado afectado le dijo a la agencia AP que se trata de ataques hechos con inteligencia artificial. El Departamento del Trabajo de EE.UU. dijo que ya hay una investigación criminal en curso.</p>

<h2>Qué pasó</h2>

<ul>
  <li>Según AP, el miércoles 9 de diciembre por la noche había <strong>9 estados con avisos de falla</strong> en sus portales de desempleo: Kansas, Maryland, Misuri, Nueva Jersey, Pensilvania, Carolina del Sur, Dakota del Sur, Texas y Wisconsin. El jueves 10, StateScoop confirmó que <strong>7 seguían fuera de línea</strong>.</li>
  <li>Maryland desconectó su sistema BEACON "en respuesta a un incidente de ciberseguridad, para proteger los datos de los usuarios" y por ahora <strong>no acepta solicitudes nuevas</strong>. El gobernador Wes Moore confirmó en X que varios estados tienen fallas.</li>
  <li>La Comisión de la Fuerza Laboral de Texas confirmó un "incidente cibernético" y dijo que los pagos siguen. Wisconsin dijo que apagó su portal temporalmente y que sigue procesando solicitudes.</li>
  <li>El funcionario citado por AP habló de <strong>picos de solicitudes a nombre de personas fallecidas</strong> y de un número inusual de <strong>cambios de correo y de cuenta bancaria</strong> de los beneficiarios. Es decir, el objetivo parece ser cobrar apoyos ajenos.</li>
  <li>Días antes, el FBI había advertido que los hackers ya usan agentes de IA para atacar a gobiernos y empresas.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> que hay al menos 17 estados afectados y al menos 7 portales apagados, que Maryland y Texas lo reconocen como incidente de ciberseguridad y que el Departamento del Trabajo abrió una investigación criminal.</li>
  <li><strong>No está confirmado:</strong> que los ataques se hayan hecho con IA. Ese dato viene de un funcionario que habló sin autorización y sin dar su nombre. Los avisos oficiales de Maryland y Texas solo dicen "incidente". Tampoco está confirmado el fraude con nombres de fallecidos: TNW aclara que no lo pudo verificar.</li>
  <li><strong>No se sabe:</strong> quién está detrás, si los ataques están coordinados ni cuánta información se llevaron.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>El ataque no fue para tumbar el sistema, fue para cambiar datos y cobrar.</strong> Lo mismo puede pasarle a tu nómina, a tus proveedores o a tus cuentas por pagar: alguien entra con una cuenta robada, cambia la CLABE de un proveedor y el dinero se va a otro lado.</li>
  <li><strong>Con IA, un solo atacante prueba miles de cuentas y contraseñas en horas.</strong> Lo que antes requería un equipo ahora lo hace un programa que no se cansa.</li>
  <li><strong>Si un gobierno con equipos de seguridad tuvo que apagar sus portales, una pyme sin vigilancia es más fácil.</strong> Y en México muchas empresas todavía cambian cuentas bancarias de proveedores con un simple correo.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Nunca cambies una cuenta bancaria por correo.</strong> Cualquier cambio de CLABE de un proveedor o empleado se confirma por llamada a un número que ya tenías.</li>
  <li><strong>Activa la verificación en dos pasos</strong> en correo, banca, nómina y en el portal de tus clientes o empleados.</li>
  <li><strong>Pon alertas a los cambios de datos sensibles:</strong> correo, teléfono y cuenta bancaria. Que llegue un aviso al titular y a alguien de Administración.</li>
  <li><strong>Revisa qué contraseñas de tu dominio andan filtradas</strong> y obliga a cambiarlas.</li>
  <li><strong>Ten escrito qué haces si tienes que apagar un sistema:</strong> quién decide, cómo sigues operando y cómo avisas a clientes y empleados.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información: obliga a saber qué datos tienes, quién puede cambiarlos, cómo se detecta un cambio raro y qué se hace ante un incidente. Es justo lo que separa un intento de fraude que se detecta a tiempo de uno que se descubre cuando el dinero ya se fue. ISO/IEC 42001 hace lo mismo con la inteligencia artificial: qué IA usa la empresa, con qué datos y con qué controles, ahora que los atacantes también usan IA.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: puertos abiertos, contraseñas filtradas, correos falsos a nombre de tu dominio y fallas conocidas. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/gobernanza-ia-iso-42001.html">el diagnóstico y gobernanza de IA con ISO/IEC 42001</a> y <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con permisos limitados y responsables desde el primer día, para bajar costos y tiempos sin abrir huecos nuevos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://statescoop.com/at-least-7-state-unemployment-systems-remain-offline-after-cyberattacks-leveraged-by-ai/" target="_blank" rel="noopener">StateScoop: At least 7 state unemployment systems remain offline after cyberattacks leveraged by AI (10 dic 2026)</a></li>
  <li><a href="https://www.yahoo.com/news/us/articles/outages-impacting-multiple-state-unemployment-055300791.html" target="_blank" rel="noopener">CBS/AP en Yahoo News: Suspected AI cyberattacks hit state unemployment websites</a></li>
  <li><a href="https://thenextweb.com/news/unemployment-systems-ai-attacks-17-states-portals-offline" target="_blank" rel="noopener">TNW: AI attacks hit 17 US states' unemployment systems, an official tells AP</a></li>
  <li><a href="https://www.wbaltv.com/article/maryland-beacon-unemployment-portal-offline-cyberattack/74662513" target="_blank" rel="noopener">WBAL-TV: Maryland's unemployment portal goes offline in nationwide cyberattack</a></li>
</ul>
`,
  },
  {
    slug: 'microsoft-parche-urgente-iis-servidores-windows-hackeados-que-hacer',
    title: 'Parche urgente de Microsoft: 3,000 servidores hackeados',
    h1: 'Microsoft saca un parche de emergencia para IIS: más de 3,000 servidores Windows ya fueron atacados. Qué hacer en tu empresa',
    description:
      'Microsoft lanzó un parche fuera de calendario para una falla de IIS en Windows Server que ya se explota en más de 3,000 servidores. Qué revisar hoy.',
    ogTitle: 'Parche de emergencia de Microsoft: más de 3,000 servidores Windows atacados por una falla de IIS',
    ogDescription:
      'La falla CVE-2026-105519 de IIS ya se explota. Huntress detectó ataques en 3,004 servidores de 2,724 organizaciones. Qué se sabe, qué no y qué hacer.',
    categoria: 'Ciberseguridad con IA',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'ataques-ia-sistemas-desempleo-17-estados-eeuu-que-hacer-empresa.html', titulo: 'Ataques con IA tumban portales en 17 estados de EE.UU.', desc: 'Otro golpe de la semana a sistemas expuestos a internet.' },
      { slug: 'nestle-hackers-piden-80-millones-dolares-que-hacer-empresa.html', titulo: 'Hackers piden 80 mdd a Nestlé: qué hacer en tu empresa', desc: 'La extorsión de la semana a una empresa global.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Microsoft publicó una <strong>actualización de emergencia, fuera de su calendario normal</strong>, para una falla de <strong>IIS (Internet Information Services)</strong>, el servidor web que viene con Windows Server. La falla, registrada como <strong>CVE-2026-105519</strong>, ya se está explotando: la firma de seguridad Huntress detectó ataques en <strong>3,004 servidores de 2,724 organizaciones</strong>.</p>

<h2>Qué pasó</h2>

<ul>
  <li>Según Reuters, citado por El País, Microsoft anunció el <strong>10 de diciembre de 2026</strong> una actualización extraordinaria para esta falla, porque los detalles técnicos ya eran públicos y había ataques activos. Pidió instalarla cuanto antes, empezando por los servidores expuestos a internet y los que corren aplicaciones delicadas.</li>
  <li>Huntress reportó la explotación en 3,004 servidores de 2,724 organizaciones, con corte del jueves 10 de diciembre. Varios medios especializados reportan que un día antes la cifra era de 2,261 servidores.</li>
  <li>En los servidores atacados se encontraron <strong>robo de contraseñas, programas para minar criptomonedas</strong> y otros componentes que permiten seguir dentro. Medios especializados que citan a Huntress reportan además <strong>webshells</strong> (puertas traseras) en carpetas de IIS que siguen funcionando aunque se reinicie el servicio.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> que la falla existe, que Microsoft ya tiene parche y que se está explotando en miles de servidores.</li>
  <li><strong>No está confirmado:</strong> la lista exacta de versiones de Windows afectadas ni los números de actualización (KB). Algunos medios publican números de KB, pero solo una fuente los da: hay que tomarlos de la página oficial de Microsoft, enlazada abajo.</li>
  <li><strong>No se sabe:</strong> quién está detrás ni cuántos servidores hay en total. Huntress solo cuenta los que ve con su monitoreo, así que la cifra real puede ser mayor. No hay reportes específicos de México.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Muchas empresas en México tienen un Windows Server en la oficina</strong> con su sistema contable, su ERP, su intranet o un portal para clientes, y nadie revisa si tiene las actualizaciones al día.</li>
  <li><strong>Parchar no basta si ya entraron.</strong> Si el atacante dejó una puerta trasera antes del parche, sigue adentro. Hay que revisar, no solo actualizar.</li>
  <li><strong>El daño no se ve.</strong> Un minero de criptomonedas solo hace lento al servidor; el robo de contraseñas no hace ruido. Te enteras cuando usan esas contraseñas contra tu correo, tu banca o tu nómina.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Pregúntale hoy a tu área de sistemas o a tu proveedor</strong> si tienen algún Windows Server con IIS y si está expuesto a internet.</li>
  <li><strong>Instala la actualización de emergencia</strong> desde la página oficial de Microsoft y reinicia el servidor.</li>
  <li><strong>Revisa si ya entraron:</strong> archivos nuevos en las carpetas de IIS, uso de procesador anormalmente alto y peticiones raras en los registros.</li>
  <li><strong>Cambia las contraseñas</strong> de las cuentas que se usan en ese servidor, sobre todo las de administrador.</li>
  <li><strong>Si no tiene por qué estar en internet, sácalo de internet.</strong> Un servidor interno no necesita estar expuesto al mundo.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información: obliga a tener un inventario de equipos, un proceso para aplicar actualizaciones a tiempo y un plan para cuando hay un incidente. Con eso, una alerta como esta se atiende en horas y no cuando el servidor ya está comprometido. ISO/IEC 42001 hace lo mismo con la inteligencia artificial: qué IA usa la empresa, con qué datos y con qué controles, ahora que los atacantes también automatizan sus ataques.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: puertos y servidores abiertos, fallas conocidas como esta, contraseñas filtradas y correos falsos a nombre de tu dominio. Cuando sale una alerta urgente te avisamos qué equipo tuyo está en riesgo. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/gobernanza-ia-iso-42001.html">el diagnóstico y gobernanza de IA con ISO/IEC 42001</a> y <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con permisos limitados y responsables desde el primer día, para bajar costos y tiempos sin abrir huecos nuevos.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519" target="_blank" rel="noopener">Microsoft Security Response Center: CVE-2026-105519 (versiones afectadas y actualizaciones)</a></li>
  <li><a href="https://www.elpais.com.co/mundo/alerta-mundial-por-ciberataque-hackers-vulneran-miles-de-servidores-windows-y-microsoft-lanza-parche-de-emergencia-1159.html" target="_blank" rel="noopener">El País (Colombia): Hackers vulneran miles de servidores Windows y Microsoft lanza parche de emergencia (11 dic 2026)</a></li>
  <li><a href="https://thecyberthrone.in/2026/12/11/microsoft-releases-emergency-out-of-band-update-for-cve-2026-105519/" target="_blank" rel="noopener">The Cyber Throne: Microsoft Releases Emergency Out-of-Band Update for CVE-2026-105519</a></li>
  <li><a href="https://www.archyde.com/microsoft-emergency-security-update-fixes-critical-iis-vulnerability-exploited-on-windows-servers/" target="_blank" rel="noopener">Archyde: Microsoft emergency security update fixes critical IIS vulnerability exploited on Windows servers</a></li>
</ul>
`,
  },
  {
    slug: 'openai-gpt-6-3-astra-riesgo-critico-ciberseguridad-que-hacer-empresa',
    title: 'OpenAI lanza GPT-6.3 Astra: riesgo crítico en ciberseguridad',
    h1: 'OpenAI lanza GPT-6.3 Astra, un modelo que trabaja más de un día solo y que la propia OpenAI califica de riesgo crítico en ciberseguridad. Qué hacer en tu empresa',
    description:
      'OpenAI lanzó GPT-6.3 Astra, su modelo más nuevo. OpenAI lo califica de riesgo crítico en ciberseguridad. Qué cambia y qué revisar en tu empresa.',
    ogTitle: 'GPT-6.3 Astra: más capaz, más barato por tarea y con riesgo "Crítico" en ciberseguridad',
    ogDescription:
      'Ve audio y video, trabaja horas sin supervisión y es mejor convirtiendo fallas conocidas en ataques. Qué se sabe, qué no y qué hacer en tu empresa.',
    categoria: 'IA en empresas',
    readTime: 6,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'microsoft-parche-urgente-iis-servidores-windows-hackeados-que-hacer.html', titulo: 'Parche urgente de Microsoft: 3,000 servidores hackeados', desc: 'Una falla conocida que ya se explota en miles de servidores.' },
      { slug: 'aws-ataques-sistemas-ia-800-por-ciento-que-hacer-empresa.html', titulo: 'AWS: ataques a sistemas de IA crecieron 800%', desc: 'Otro dato de la semana sobre ataques a empresas.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>El jueves 11 de diciembre de 2026 OpenAI lanzó <strong>GPT-6.3 Astra</strong>, su nuevo modelo principal para ChatGPT, Codex y su API. Llega menos de un mes después de GPT-6.2 Astra, que recibió muchas críticas de los usuarios. El nuevo modelo puede <strong>ver video y escuchar audio directamente</strong> y tiene un <strong>modo persistente que le permite trabajar solo durante horas, a veces más de un día</strong>, en una sola tarea. Y la propia OpenAI lo califica como de <strong>riesgo "Crítico" en ciberseguridad</strong>.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Quién lo tiene:</strong> ya está disponible en ChatGPT y Codex para las cuentas Plus, Pro, Business, Edu y Enterprise, y en la API como <code>gpt-6.3-astra</code>.</li>
  <li><strong>Precio:</strong> igual que el modelo anterior en la API, 8 dólares por millón de tokens de entrada y 40 por millón de salida. En ChatGPT, las cuentas Plus, Pro y Business tienen <strong>tres veces más uso incluido</strong> que con GPT-6.2 Astra. OpenAI dice que en la API responde 25% más rápido.</li>
  <li><strong>Audio y video:</strong> es el primer modelo Astra que procesa el sonido y el movimiento directamente, sin pasar primero por una transcripción o por fotos sueltas del video.</li>
  <li><strong>Modo persistente:</strong> en Codex y en la API se le puede pedir que dedique horas a un problema. OpenAI dice que puede trabajar "horas, y a veces más de un día".</li>
  <li><strong>Riesgo en ciberseguridad:</strong> en su evaluación de riesgos, OpenAI lo pone en nivel "Crítico" para ciberseguridad, el mismo que el modelo anterior, y en "Alto" para biología, química y automejora de la IA. Su reporte de seguridad dice que es <strong>mejor para convertir fallas de software ya conocidas en ataques que funcionan</strong>, y que por eso le puso más restricciones a ese tipo de ayuda.</li>
  <li>Sam Altman reconoció en la presentación que a la gente no le gustaron cosas del modelo anterior.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> la fecha, quién lo tiene, el precio, el triple de uso en ChatGPT y la calificación de riesgo. Fortune, MacRumors, VentureBeat y 9to5Mac coinciden en eso.</li>
  <li><strong>Se sabe también</strong>, por el propio reporte de OpenAI, que en algunas pruebas el modelo fue <strong>más propenso a seguir adelante sin permiso</strong> en tareas que lo requieren, o a hacer más de lo que el usuario pidió.</li>
  <li><strong>No está verificado de forma independiente:</strong> que supere a los modelos de Anthropic y Google en la mayoría de las pruebas. Esas cifras son de la tabla de OpenAI; nadie externo las ha confirmado todavía.</li>
  <li><strong>No se sabe:</strong> cuánto cuesta en la práctica dejarlo trabajar horas en modo persistente, ni si ya hay casos de atacantes usándolo.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Las fallas conocidas se vuelven ataques más rápido.</strong> Cuando sale un parche, como el de Microsoft para IIS de esta semana, el tiempo entre que se publica la falla y que alguien la explota se acorta. Si tu empresa tarda semanas en actualizar, ese hueco es cada vez más peligroso.</li>
  <li><strong>Un agente que trabaja solo un día entero necesita límites.</strong> Si alguien de tu equipo lo conecta a tu correo, tu ERP o tu servidor, y el modelo tiende a hacer más de lo pedido, puede borrar, mandar o cambiar cosas que nadie autorizó.</li>
  <li><strong>Para trabajo real, la IA está más barata y más capaz.</strong> Analizar llamadas de ventas, videos de obra o grabaciones de juntas ya no requiere transcribir primero. Quien la ponga a trabajar con orden ahorra tiempo y dinero; quien la deje suelta, abre huecos.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de quién usa qué IA</strong> en tu empresa y con qué cuentas. Muchas veces se usan cuentas personales con información de la empresa.</li>
  <li><strong>Ningún agente de IA con permisos de administrador.</strong> Que lea lo que necesita, que no pueda borrar ni mandar dinero, y que pida confirmación antes de mandar correos o mensajes a clientes.</li>
  <li><strong>Pon fecha límite a las actualizaciones</strong> de servidores y equipos expuestos a internet: días, no meses.</li>
  <li><strong>Revisa qué tienes expuesto a internet</strong>: servidores, puertos abiertos y contraseñas filtradas de tu dominio.</li>
  <li><strong>Escoge un proceso concreto para probar el modelo</strong> (cotizaciones, reportes, atención a clientes) y mide cuánto tiempo y dinero ahorra, en lugar de dejar que cada quien lo use como quiera.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO/IEC 42001 es la norma de gestión de la inteligencia artificial: obliga a saber qué IA usa la empresa, con qué datos, con qué permisos y quién responde si algo sale mal. Con modelos que trabajan solos durante horas, eso deja de ser teoría. ISO 27001 es la norma de seguridad de la información: inventario de equipos, actualizaciones a tiempo y un plan para incidentes, justo lo que hace falta cuando las fallas conocidas se convierten en ataques más rápido.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p>En <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con permisos limitados y responsables desde el primer día, para bajar costos y tiempos y subir la utilidad. Con una desarrolladora de vivienda, un agente de KPIs encontró <strong>$4 millones anuales de ahorro en un solo departamento</strong>. Y con <a href="../servicios/gobernanza-ia-iso-42001.html">el diagnóstico y gobernanza de IA con ISO/IEC 42001</a> dejamos por escrito qué IA se usa, para qué y con qué controles.</p>

<p>Del lado de la seguridad, <a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: puertos y servidores abiertos, fallas conocidas, contraseñas filtradas y correos falsos a nombre de tu dominio. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/" target="_blank" rel="noopener">Fortune: OpenAI launches a new flagship model, GPT-6.3 Astra (11 dic 2026)</a></li>
  <li><a href="https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/" target="_blank" rel="noopener">MacRumors: OpenAI Launches GPT-6.3 Astra as New ChatGPT Flagship (11 dic 2026)</a></li>
  <li><a href="https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode" target="_blank" rel="noopener">VentureBeat: OpenAI launches GPT-6.3 Astra with native audio-video perception and 24-hour Persistent mode</a></li>
  <li><a href="https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/" target="_blank" rel="noopener">9to5Mac: OpenAI updates ChatGPT with Astra GPT-6.3 model, here's what's new</a></li>
</ul>
`,
  },
  {
    slug: 'francia-tesoro-ciberataque-falla-microsoft-que-hacer-empresa',
    title: 'Hackean el Tesoro de Francia por una falla de Microsoft',
    h1: 'Hackean el Tesoro de Francia por una falla crítica de Microsoft y el ministerio desconecta servicios. Qué hacer en tu empresa',
    description:
      'Un atacante entró al Tesoro de Francia por una falla reciente de Microsoft. El ministerio apagó servicios. Qué se sabe, qué no y qué revisar en tu empresa.',
    ogTitle: 'El Tesoro de Francia apaga servicios tras un ataque por una falla de Microsoft',
    ogDescription:
      'Entraron en una noche por una falla reciente y crítica. El ministerio no dice cuál ni si se llevaron datos. Qué revisar en tu empresa esta semana.',
    categoria: 'Ciberseguridad con IA',
    readTime: 5,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'microsoft-parche-urgente-iis-servidores-windows-hackeados-que-hacer.html', titulo: 'Parche urgente de Microsoft: 3,000 servidores hackeados', desc: 'La falla de Microsoft que se explotó esa misma semana.' },
      { slug: 'openai-gpt-6-3-astra-riesgo-critico-ciberseguridad-que-hacer-empresa.html', titulo: 'GPT-6.3 Astra: riesgo crítico en ciberseguridad', desc: 'Por qué las fallas conocidas se vuelven ataques más rápido.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>El Ministerio de Economía de Francia informó que la <strong>Dirección General del Tesoro</strong> sufrió un ciberataque. En la noche del 9 al 10 de diciembre de 2026, un atacante <strong>aprovechó una falla crítica y reciente en una aplicación de Microsoft</strong> para entrar a su sistema de información. Como medida preventiva, el ministerio <strong>desconectó varios servicios</strong> mientras dura la investigación. El comunicado oficial tiene fecha del 11 de diciembre y se difundió el sábado 12.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Quién:</strong> la Dirección General del Tesoro, la oficina del gobierno francés que lleva la previsión económica, la política financiera del Estado y el financiamiento de la deuda pública.</li>
  <li><strong>Cómo entraron:</strong> según el comunicado N°1323 del ministerio, un actor malicioso explotó "una falla crítica reciente ligada a una aplicación de Microsoft".</li>
  <li><strong>Qué hizo el ministerio:</strong> tomó medidas de defensa y sacó de línea algunos servicios "de manera preventiva, durante las investigaciones". Sus equipos trabajan con las áreas de seguridad informática del gobierno para hacer el diagnóstico y restablecer todo lo antes posible.</li>
  <li><strong>Qué servicios se apagaron:</strong> el ministerio no los enlista. El medio francés Génération NT reporta que se afectaron las herramientas de apoyo a empresas exportadoras y el envío de previsiones financieras a los gabinetes ministeriales; ese detalle es del medio, no del comunicado.</li>
  <li><strong>El contexto:</strong> es el segundo caso en Bercy, la sede del ministerio, en pocos meses. La autoridad fiscal francesa (DGFiP) fue atacada durante el verano, y el 10 de diciembre la autoridad de protección de datos (CNIL) hizo público un requerimiento formal a esa dependencia.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> la fecha de la intrusión, que la puerta de entrada fue una falla reciente de Microsoft y que hay servicios apagados. Todo eso está en el comunicado oficial.</li>
  <li><strong>No se sabe qué producto de Microsoft fue.</strong> El ministerio no lo nombra ni da un número de falla. Esa misma semana Microsoft sacó un parche de emergencia para su servidor web IIS, pero <strong>nadie ha confirmado que sea la misma falla</strong>.</li>
  <li><strong>No se sabe si se llevaron información.</strong> El comunicado no habla de robo de datos. Los medios franceses reportan que no hay robo confirmado, pero que tampoco se puede descartar.</li>
  <li><strong>No se sabe quién fue.</strong> Ningún grupo se ha atribuido el ataque.</li>
  <li><strong>Sin relación confirmada con el ataque al fisco:</strong> según L'Informatique, el ministerio no establece ningún vínculo técnico entre este caso y los de la DGFiP.</li>
  <li><strong>No hay fecha</strong> para que los servicios vuelvan a funcionar.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Usas el mismo software.</strong> Windows, servidores de Microsoft, correo y aplicaciones de oficina están en casi todas las empresas de México. Una falla "reciente y crítica" te toca igual que a un ministerio.</li>
  <li><strong>El atacante entró en días, no en meses.</strong> La falla era reciente y ya la estaban usando. Si en tu empresa las actualizaciones se instalan "cuando haya tiempo", ese es el hueco.</li>
  <li><strong>Apagar para contener cuesta.</strong> El Tesoro francés prefirió desconectar servicios antes que dejar que el atacante se moviera por la red. Pregúntate cuánto te cuesta un día sin tu sistema de facturación, tu ERP o tu correo, y si alguien sabe qué apagar primero.</li>
  <li><strong>Un segundo incidente pesa más.</strong> Después del ataque al fisco, la autoridad de datos ya le había llamado la atención al ministerio. En México, un incidente con datos de clientes o empleados también trae obligaciones ante la ley de protección de datos.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de lo que tienes expuesto a internet:</strong> servidores, accesos remotos, páginas, correo. No se puede actualizar a tiempo lo que no sabes que tienes.</li>
  <li><strong>Instala los parches críticos de Microsoft de diciembre</strong> en servidores y equipos, empezando por los que dan a internet. Pon plazo en días.</li>
  <li><strong>Separa tu red.</strong> Que entrar a un servidor no le dé al atacante paso libre a contabilidad, nómina o respaldos.</li>
  <li><strong>Escribe un plan de una hoja:</strong> quién decide desconectar, qué se apaga primero, a quién se le avisa y cómo se sigue trabajando mientras tanto.</li>
  <li><strong>Prueba un respaldo.</strong> Restaura un archivo o una base de datos de verdad; un respaldo que nunca se ha probado no cuenta.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información. Pide justo lo que este caso pone a prueba: inventario de equipos y sistemas, actualizaciones con plazo, redes separadas y un plan de respuesta a incidentes que diga quién hace qué. ISO/IEC 42001 es la norma de gestión de la inteligencia artificial: obliga a saber qué IA usa la empresa, con qué datos y con qué permisos, algo que importa cada vez más ahora que los atacantes también usan IA para encontrar y explotar fallas más rápido.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: puertos y servidores abiertos, fallas conocidas sin parchar, contraseñas filtradas y correos falsos a nombre de tu dominio. Cuando sale una falla crítica como la de esta semana, sabes el mismo día si te toca. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con permisos limitados y responsables desde el primer día, para bajar costos y tiempos y subir la utilidad.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://presse.economie.gouv.fr/acces-illegitime-au-systeme-dinformation-de-la-direction-generale-du-tresor/" target="_blank" rel="noopener">Ministerio de Economía de Francia: Accès illégitime au système d'information de la direction générale du Trésor (comunicado N°1323, 11 dic 2026)</a></li>
  <li><a href="https://www.linformatique.org/cyberattaque-direction-generale-tresor-faille-microsoft/" target="_blank" rel="noopener">L'Informatique: La direction générale du Trésor visée par une cyberattaque (12 dic 2026)</a></li>
  <li><a href="https://generation-nt.com/actualites/fisc-bercy-cyberattaque-intrusion-faille-microsoft-2085970" target="_blank" rel="noopener">Génération NT: Nouvelle intrusion informatique à Bercy, une faille Microsoft en cause (12 dic 2026)</a></li>
</ul>
`,
  },
  {
    slug: 'ryanair-apexx-proveedor-pagos-hackeo-500-mil-pasajeros-que-hacer-empresa',
    title: 'Hackean a un proveedor de Ryanair: 500 mil pasajeros',
    h1: 'Hackean al proveedor de pagos de Ryanair y quedan expuestos los datos de 500 mil pasajeros. Qué revisar con tus proveedores',
    description:
      'Entraron a APEXX, proveedor de pagos de Ryanair, y se expusieron datos de 500 mil pasajeros. Qué se sabe, qué no y qué revisar con tus proveedores.',
    ogTitle: 'A Ryanair no la hackearon: hackearon a su proveedor de pagos',
    ogDescription:
      'Datos de 500 mil pasajeros expuestos por una falla en un tercero. Qué pedirle esta semana a los proveedores que guardan datos de tus clientes.',
    categoria: 'Ciberseguridad con IA',
    readTime: 5,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'francia-tesoro-ciberataque-falla-microsoft-que-hacer-empresa.html', titulo: 'Hackean el Tesoro de Francia por una falla de Microsoft', desc: 'Otro ataque de la misma semana, por una falla sin parchar.' },
      { slug: 'nestle-hackers-piden-80-millones-dolares-que-hacer-empresa.html', titulo: 'Nestlé: hackers piden 80 millones de dólares', desc: 'Qué pasa cuando los datos robados se usan para extorsionar.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>La aerolínea irlandesa Ryanair confirmó el 11 de diciembre de 2026 que un ataque a <strong>APEXX, su proveedor externo de pagos</strong>, expuso datos personales de <strong>alrededor de 500,000 pasajeros</strong>. Los sistemas de Ryanair no fueron vulnerados: la información salió de la base de datos del proveedor. La aerolínea dejó de procesar pagos con APEXX y limitó los cambios en línea a las reservaciones afectadas.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Por dónde entraron:</strong> según los avisos que Ryanair mandó a sus clientes y que revisó BleepingComputer, un tercero no autorizado accedió a la base de datos de APEXX alrededor del 3 de diciembre de 2026.</li>
  <li><strong>Qué datos se expusieron:</strong> nombres, datos de contacto y números de reservación. Ryanair afirma que no se comprometió información de pago.</li>
  <li><strong>Qué dijo Ryanair:</strong> "Este incidente ocurrió dentro de los sistemas de APEXX y no afectó los sistemas de TI de Ryanair". La empresa está avisando a todos los afectados y reportó el caso a la autoridad irlandesa de protección de datos.</li>
  <li><strong>Qué medidas tomó:</strong> suspendió los pagos a través de APEXX hasta que el proveedor confirme que el incidente está resuelto, y desactivó en línea los cambios de nombre, fecha, hora y ruta en las reservaciones afectadas; esos cambios ahora se hacen con servicio a clientes.</li>
  <li><strong>Qué dijo el proveedor:</strong> APEXX confirmó el incidente, dijo que lo contuvo rápido y que especialistas independientes lo verificaron. No dio más detalles mientras sigue la investigación.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> la cifra aproximada de afectados, el tipo de datos y que la entrada fue por el proveedor. Todo viene de la declaración de Ryanair y de la confirmación de APEXX.</li>
  <li><strong>No se sabe cómo entraron a APEXX.</strong> Ninguna de las dos empresas ha explicado la falla.</li>
  <li><strong>No se sabe quién fue.</strong> Nadie se ha atribuido el ataque.</li>
  <li><strong>No está confirmado el alcance total.</strong> APEXX dice que todavía investiga el impacto. Otros medios reportan que más aerolíneas clientes del mismo proveedor resultaron afectadas; ese dato no viene en las fuentes que revisamos para esta nota.</li>
  <li><strong>El riesgo que sí advierte Ryanair:</strong> correos, llamadas o mensajes falsos a nombre de la aerolínea que usen los datos reales de la reservación para parecer legítimos.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Tus proveedores guardan datos de tus clientes.</strong> La pasarela de pagos, el sistema de facturación, el CRM, la nómina, la paquetería. Si entran a uno de ellos, los datos expuestos son los de tu gente y el aviso lo tienes que dar tú.</li>
  <li><strong>El cliente no distingue.</strong> Los titulares dicen "Ryanair", no "APEXX". El golpe a la confianza se lo lleva la marca que el cliente conoce.</li>
  <li><strong>Los datos "poco sensibles" sirven para estafar.</strong> Con nombre, teléfono y número de reservación o de pedido, un estafador arma un mensaje que cualquiera creería. Pasa igual con un folio de factura o una guía de envío.</li>
  <li><strong>La responsabilidad sigue siendo tuya.</strong> En México, la ley de protección de datos personales hace responsable a la empresa que recabó los datos aunque los trate un tercero por encargo.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de proveedores con datos tuyos:</strong> quién guarda datos de clientes, empleados o pagos, y qué datos exactamente.</li>
  <li><strong>Revisa el contrato de los tres más importantes:</strong> que diga en cuánto tiempo te avisan de un incidente y qué medidas de seguridad mantienen.</li>
  <li><strong>Comparte lo mínimo.</strong> Si el proveedor de pagos no necesita el teléfono o la dirección del cliente, no se los mandes.</li>
  <li><strong>Ten un plan B.</strong> Ryanair pudo apagar a su proveedor porque tenía otra forma de cobrar. Pregúntate qué pasa si mañana tienes que desconectar tu pasarela o tu sistema de facturación.</li>
  <li><strong>Deja escrito el aviso a clientes.</strong> Un texto listo que diga qué pasó, qué datos y qué nunca les vas a pedir por correo o teléfono.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información y tiene controles específicos para la relación con proveedores: saber qué información maneja cada uno, ponerlo en el contrato, revisarlo cada cierto tiempo y tener un plan de respuesta cuando el incidente es de un tercero. ISO/IEC 42001 es la norma de gestión de la inteligencia artificial y pide lo mismo para las herramientas de IA que contratas: qué datos les das, dónde se guardan y quién responde si algo sale mal.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: servidores y puertos abiertos, fallas conocidas sin parchar, contraseñas filtradas y correos falsos a nombre de tu dominio. Si después de una filtración en un proveedor aparecen credenciales de tu empresa o alguien empieza a mandar correos haciéndose pasar por ti, lo sabes ese mismo día. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, cuidando qué datos se le dan a cada herramienta y a cada proveedor, para bajar costos y tiempos y subir la utilidad.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/" target="_blank" rel="noopener">BleepingComputer: Ryanair data breach at payment provider impacts 500,000 passengers</a></li>
  <li><a href="https://www.irishstar.com/news/ireland-news/ryanair-leak-personal-data-breach-37970699" target="_blank" rel="noopener">Irish Star: Personal details of 500,000 Ryanair passengers impacted by data breach (declaración de Ryanair del 11 dic 2026)</a></li>
</ul>
`,
  },
  {
    slug: 'nasa-80-agencias-eeuu-hackeadas-ia-falla-microsoft-iis-que-hacer-empresa',
    title: 'Hackean la NASA y 80 agencias con IA por falla de IIS',
    h1: 'Hackers con IA entran a la NASA y a cerca de 80 agencias de EE. UU. por la falla de Microsoft IIS. Qué hacer en tu empresa',
    description:
      'Dos hackers con IA usaron la falla de Microsoft IIS para entrar a la NASA, Energía y casi 80 agencias de EE. UU. Qué se sabe y qué revisar en tu empresa.',
    ogTitle: 'Dos hackers con IA entraron a la NASA y a casi 80 agencias de EE. UU. por una falla de Microsoft',
    ogDescription:
      'Reuters revisó los registros de los atacantes: la falla de IIS se convirtió en una ola mundial en días. Qué revisar hoy si tienes un servidor Windows.',
    categoria: 'Ciberseguridad con IA',
    readTime: 5,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'microsoft-parche-urgente-iis-servidores-windows-hackeados-que-hacer.html', titulo: 'Parche urgente de Microsoft: 3,000 servidores hackeados', desc: 'La falla de IIS y el parche que hay que instalar.' },
      { slug: 'francia-tesoro-ciberataque-falla-microsoft-que-hacer-empresa.html', titulo: 'Hackean el Tesoro de Francia por una falla de Microsoft', desc: 'Otro gobierno que cayó por una falla reciente de Microsoft.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Reuters publicó el 14 de diciembre de 2026 que una nueva ola de ataques hechos con inteligencia artificial alcanzó a la <strong>NASA, al Departamento de Energía y a la Oficina de Patentes de Estados Unidos</strong>, además de <strong>cerca de 80 dependencias federales, estatales y locales</strong>. Los atacantes aprovecharon la falla recién revelada en <strong>Microsoft IIS</strong>, el software que usan millones de servidores Windows para publicar sitios y servicios en internet. Reuters aclara que no pudo determinar qué tan graves fueron las intrusiones.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Quiénes fueron:</strong> dos hackers. No se ha publicado su identidad ni su país.</li>
  <li><strong>Cómo se supo:</strong> los atacantes dejaron expuestos en internet, por error, sus propios registros. Los encontraron varias firmas de seguridad, entre ellas SocRadar, Hudson Rock (Israel) e Infrawatch (Reino Unido). Reuters revisó esos datos, que enlistan a las víctimas y muestran paso a paso cómo sus herramientas de IA les ayudaron a entrar.</li>
  <li><strong>A quién le pegaron:</strong> además de las tres dependencias, la lista incluye al Servicio de Parques Nacionales, al Laboratorio Nacional de Oak Ridge, que hace investigación nuclear y tiene supercomputadoras, y al Sitio de Seguridad Nacional de Nevada. City AM reporta que también hay tribunales federales y que los investigadores cuentan más de 300 posibles víctimas en total.</li>
  <li><strong>Qué dijeron las dependencias:</strong> la Oficina de Patentes confirmó una "intrusión deliberada" detectada el jueves, con impacto "muy limitado" y sin evidencia de datos sensibles comprometidos. El Departamento de Energía dijo que conoce la falla, que sus equipos evalúan la actividad reportada y que ya aseguraron sus sistemas. La NASA respondió que no comenta reportes específicos.</li>
  <li><strong>La velocidad:</strong> "La IA está permitiendo que los atacantes operen hasta 100 veces más rápido que antes", dijo a Reuters Huzeyfe Onal, director de SocRadar.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> la lista de víctimas, que la entrada fue por la falla de IIS y que los atacantes usaron IA para automatizar el trabajo. Todo sale de los registros que revisó Reuters y de las firmas de seguridad.</li>
  <li><strong>No se sabe qué tan profundo entraron.</strong> Reuters no pudo establecer la gravedad. City AM reporta que los registros indican robo de contraseñas y archivos de correo de la NASA; la NASA no lo ha confirmado.</li>
  <li><strong>No se sabe quiénes son</strong> ni qué buscaban.</li>
  <li><strong>Sí hay parche.</strong> Microsoft publicó una actualización de emergencia para esta falla. Los que cayeron son servidores que no la tenían instalada cuando pasaron los atacantes.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>Es el mismo servidor.</strong> IIS viene con Windows Server. Si tu ERP, tu portal de clientes, tu facturación o tu intranet corren en un servidor Windows que da a internet, estás en la misma lista de posibles blancos.</li>
  <li><strong>Ya no hace falta un equipo grande.</strong> Dos personas con herramientas de IA recorrieron cientos de organizaciones en días. Antes eso requería meses y mucha gente.</li>
  <li><strong>No eligen por tamaño.</strong> Las herramientas barren internet buscando el servidor vulnerable. Una empresa mediana de México sale en el mismo escaneo que una agencia federal.</li>
  <li><strong>La ventana para parchar se acabó.</strong> Entre que se publica una falla y que la explotan en masa ahora pasan días. "Actualizamos cada trimestre" ya no alcanza.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Pregunta hoy si tienes IIS expuesto a internet.</strong> Tu área de sistemas o tu proveedor debe poder contestarlo en una hora.</li>
  <li><strong>Instala el parche de emergencia de Microsoft para IIS</strong> en esos servidores, empezando por los que dan a internet.</li>
  <li><strong>Si el servidor estuvo expuesto sin parche, revísalo como si ya hubieran entrado:</strong> archivos nuevos en las carpetas del sitio, usuarios que nadie creó y conexiones salientes raras.</li>
  <li><strong>Cambia las contraseñas</strong> de las cuentas que viven en ese servidor y activa el segundo factor en el correo.</li>
  <li><strong>Saca de internet lo que no tiene por qué estar ahí.</strong> Paneles de administración e intranets van detrás de una VPN.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información. Pide tener inventario de lo que la empresa expone a internet, plazos definidos para instalar parches críticos, revisión de registros y un plan de respuesta a incidentes: justo lo que separa a las organizaciones que parcharon a tiempo de las que salieron en la lista. ISO/IEC 42001 es la norma de gestión de la inteligencia artificial, y este caso muestra por qué importa también del otro lado: la IA ya es una herramienta de trabajo de los atacantes, y una empresa necesita saber qué IA usa, con qué permisos y quién responde por ella.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: servidores y puertos abiertos, fallas conocidas sin parchar como esta de IIS, contraseñas filtradas y correos falsos a nombre de tu dominio. Cuando sale una falla que ya se está explotando, sabes el mismo día si tienes un servidor afectado, antes de que pase el escaneo de los atacantes. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con permisos limitados y responsables desde el primer día, para bajar costos y tiempos y subir la utilidad.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.huffpost.com/entry/ai-powered-hacks-hit-us-agencies_n_6b1fe21ee4b06df78a811b6d" target="_blank" rel="noopener">Reuters, vía HuffPost: U.S. Space, Energy And Patent Agencies Hit By New AI Hacking Wave, Data Shows (14 dic 2026)</a></li>
  <li><a href="https://www.business-standard.com/world-news/nasa-us-energy-and-patent-agencies-hit-by-new-ai-powered-hacking-wave-126121401581_1.html" target="_blank" rel="noopener">Reuters, vía Business Standard: NASA, US energy and patent agencies hit by new AI-powered hacking wave</a></li>
  <li><a href="https://www.cityam.com/nasa-latest-victim-of-cyber-spree-as-hackers-exploit-microsoft-flaw/" target="_blank" rel="noopener">City AM: Nasa latest victim of cyber spree as hackers exploit Microsoft flaw</a></li>
</ul>
`,
  },
  {
    slug: 'woolworths-ciberataque-180-millones-ventas-perdidas-que-hacer-empresa',
    title: 'Woolworths pierde 115 millones de dólares por un hackeo',
    h1: 'Woolworths pierde 180 millones de dólares australianos en ventas en seis días por un ciberataque. Cuánto te cuesta a ti un día sin sistema',
    description:
      'Un ciberataque apagó la tienda en línea de Woolworths: 180 millones australianos en ventas perdidas en seis días. Qué se sabe y qué revisar en tu empresa.',
    ogTitle: 'Seis días sin tienda en línea: Woolworths pierde 115 millones de dólares en ventas',
    ogDescription:
      'El mayor supermercado de Australia apagó su comercio electrónico por un ciberataque y ya puso la cifra. Haz la misma cuenta para tu empresa.',
    categoria: 'Ciberseguridad con IA',
    readTime: 5,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'ryanair-apexx-proveedor-pagos-hackeo-500-mil-pasajeros-que-hacer-empresa.html', titulo: 'Hackean a un proveedor de Ryanair: 500 mil pasajeros', desc: 'Cuando el golpe entra por un proveedor.' },
      { slug: 'nestle-hackers-piden-80-millones-dolares-que-hacer-empresa.html', titulo: 'Nestlé: hackers piden 80 millones de dólares', desc: 'Otra empresa de consumo extorsionada con datos robados.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Woolworths, la cadena de supermercados más grande de Australia, informó a la bolsa de valores de su país que un ciberataque le ha costado <strong>cerca de 180 millones de dólares australianos en ventas</strong> (unos 115 millones de dólares estadounidenses) en solo seis días. Para aislar los sistemas afectados, la empresa apagó su tienda en línea y varios sistemas internos. Las tiendas físicas siguieron abiertas.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Dos incidentes seguidos.</strong> Hace dos semanas Woolworths reveló que unos atacantes accedieron a una base de datos con información de hasta 14 millones de clientes australianos. El 8 de diciembre de 2026 detectó un segundo ataque y sacó de línea su comercio electrónico.</li>
  <li><strong>La cifra oficial.</strong> En su aviso a la bolsa australiana (ASX), la empresa dijo: "Desde que el segundo incidente comenzó el 8 de diciembre, las ventas del Grupo al 13 de diciembre se han visto afectadas negativamente en aproximadamente 180 millones de dólares", de los cuales unos 140 millones corresponden a su negocio de alimentos en Australia.</li>
  <li><strong>No fue solo la página.</strong> Según el aviso, el ataque alteró la operación de centros de distribución y de tiendas.</li>
  <li><strong>Todavía no termina.</strong> Woolworths advierte que "hasta que se restablezcan las operaciones de comercio electrónico y la funcionalidad de los sistemas, se espera un impacto adicional en ventas y utilidades", y no da fecha de regreso.</li>
  <li><strong>Quién investiga.</strong> La empresa trabaja con la agencia australiana de inteligencia de señales, la oficina nacional de ciberseguridad y especialistas externos.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> las fechas, la cifra de ventas perdidas y que hubo que apagar sistemas. Todo viene del aviso de la empresa a la bolsa.</li>
  <li><strong>No se sabe cómo entraron</strong> ni cuándo descubrieron la primera intrusión.</li>
  <li><strong>No se sabe si hubo exigencia de rescate.</strong> Woolworths no lo ha dicho ni ha respondido a la prensa.</li>
  <li><strong>Sin confirmar:</strong> un ciberdelincuente que usa el nombre KrimCo se atribuyó el ataque en un foro ruso y pide entre 100,000 y 200,000 dólares por un archivo de 90 GB con nombres, correos, teléfonos, fechas de nacimiento y direcciones de más de 10 millones de personas. Lo reporta BleepingComputer; la empresa no lo ha confirmado.</li>
  <li><strong>No se sabe si los dos incidentes están relacionados.</strong></li>
  <li><strong>El costo final no está cerrado:</strong> los 180 millones son ventas no realizadas en seis días. Faltan la recuperación, la investigación y los avisos a clientes. Medios australianos reportan que la empresa ya notificó a sus aseguradoras.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>El costo grande no fue el rescate, fue parar.</strong> Los datos robados se ofrecen en 100 a 200 mil dólares. Las ventas perdidas van en 115 millones. Lo caro de un ataque es el tiempo sin operar.</li>
  <li><strong>Apagar es una decisión de negocio.</strong> Woolworths prefirió desconectar para contener. Eso funciona si alguien sabe qué se apaga, quién lo decide y cómo se sigue vendiendo mientras tanto.</li>
  <li><strong>La tienda en línea está conectada a todo.</strong> El ataque llegó a centros de distribución y a sistemas de tienda. En una empresa mediana pasa igual: el portal de pedidos, el inventario, la facturación y el almacén comparten red y contraseñas.</li>
  <li><strong>La cuenta se puede hacer antes.</strong> Divide tus ventas del mes entre los días hábiles: eso cuesta, como mínimo, un día sin sistema de pedidos o de facturación. Con ese número se decide cuánto vale prevenir.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Ponle precio a un día parado.</strong> Ventas diarias, más nómina que se paga sin producir, más penalizaciones por entregas tardías.</li>
  <li><strong>Escribe el plan manual.</strong> Cómo se levanta un pedido, se factura y se surte si el sistema no está. Una hoja por área.</li>
  <li><strong>Separa las redes.</strong> Que entrar a la página o a un equipo de oficina no dé paso al almacén, a la producción ni a los respaldos.</li>
  <li><strong>Prueba un respaldo de verdad.</strong> Restaura el sistema de pedidos en otro equipo y mide cuánto tarda. Ese es tu tiempo real de recuperación.</li>
  <li><strong>Define quién decide desconectar</strong> y a quién se le avisa: dirección, clientes, proveedores y, si hay datos personales, la autoridad.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información y trata este caso de frente: pide un plan de continuidad del negocio, respaldos probados, redes separadas y un procedimiento de respuesta a incidentes con responsables. Es la diferencia entre perder un día y perder una semana. ISO/IEC 42001 es la norma de gestión de la inteligencia artificial y aplica el mismo criterio a los sistemas con IA que hoy mueven pedidos, inventarios y atención a clientes: saber qué hacen, con qué datos y qué pasa en la operación si se detienen.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: servidores y puertos abiertos, fallas conocidas sin parchar, contraseñas filtradas y correos falsos a nombre de tu dominio. El objetivo es encontrar la puerta abierta antes de que alguien la use, que sale mucho más barato que un día sin vender. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, con un plan para seguir operando si un sistema se cae, para bajar costos y tiempos y subir la utilidad.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.bleepingcomputer.com/news/security/woolworths-reports-180-million-sales-loss-after-cyberattacks/" target="_blank" rel="noopener">BleepingComputer: Woolworths reports $180 million sales loss after cyberattacks (15 dic 2026)</a></li>
  <li><a href="https://www.itnews.com.au/news/woolworths-takes-initial-180m-hit-from-cyber-attacks-631086" target="_blank" rel="noopener">iTnews: Woolworths takes initial $180m hit from cyber attacks</a></li>
</ul>
`,
  },
  {
    slug: 'redsys-ciberataque-500-mil-tarjetas-pasarela-pagos-que-hacer-empresa',
    title: 'Hackean Redsys: 500 mil tarjetas expuestas en España',
    h1: 'Hackean la pasarela de pagos de Redsys: unas 500,000 tarjetas expuestas en pleno Cyber Monday. Qué revisar si tu empresa cobra en línea',
    description:
      'Redsys, la procesadora de pagos de la banca española, reconoció un ciberataque que expuso unas 500,000 tarjetas. Qué se sabe y qué revisar en tu empresa.',
    ogTitle: 'Redsys reconoce un ciberataque: unas 500,000 tarjetas expuestas con número, vencimiento y CVV',
    ogDescription:
      'El ataque fue el 30 de noviembre y se hizo público dos semanas después. Lo que le toca revisar a cualquier empresa que cobra con tarjeta por internet.',
    categoria: 'Ciberseguridad con IA',
    readTime: 5,
    hero: HERO,
    ctaTitle: CTA_TITLE,
    ctaText: CTA_TEXT,
    relacionados: [
      { slug: 'ryanair-apexx-proveedor-pagos-hackeo-500-mil-pasajeros-que-hacer-empresa.html', titulo: 'Hackean a un proveedor de Ryanair: 500 mil pasajeros', desc: 'Otro golpe que entró por el proveedor de pagos.' },
      { slug: 'woolworths-ciberataque-180-millones-ventas-perdidas-que-hacer-empresa.html', titulo: 'Woolworths pierde 115 millones de dólares por un hackeo', desc: 'Cuánto cuesta un día sin sistema.' },
      { slug: '../servicios/ciberseguridad-ia.html', titulo: 'Inspector Hacker: ciberseguridad con IA', desc: 'Agentes que vigilan tu empresa todos los días y un reporte mensual que una persona revisa contigo.' },
    ],
    contenido: `
<p>Redsys, la empresa que procesa los pagos con tarjeta de la banca española, reconoció el 14 de diciembre de 2026 que sufrió un ciberataque en su pasarela de comercio electrónico. Según la propia compañía, quedaron expuestos los datos de <strong>unas 500,000 tarjetas</strong> usadas en compras por internet el 30 de noviembre, en pleno Cyber Monday.</p>

<h2>Qué pasó</h2>

<ul>
  <li><strong>Quién es Redsys.</strong> No es un banco: es la empresa, propiedad de las entidades financieras, que conecta bancos, comercios y tarjetahabientes en España. Según su sitio, la usan 1.6 millones de comercios.</li>
  <li><strong>Qué se llevaron.</strong> Redsys describe el incidente como una "posible extracción no autorizada de información". Reconoce que quedaron expuestos el número completo de la tarjeta, la fecha de vencimiento y el código de seguridad (CVV).</li>
  <li><strong>A quién le tocó.</strong> A quienes teclearon a mano los datos de su tarjeta en una tienda en línea. La empresa dice que no afectó los pagos en terminales físicas, las transferencias con Bizum ni las compras con tarjetas previamente guardadas.</li>
  <li><strong>La cifra oficial.</strong> Unas 500,000 tarjetas, el 0.34% de las que operan en la plataforma.</li>
  <li><strong>Dos semanas sin aviso público.</strong> Redsys dice que detectó y neutralizó el ataque el mismo 30 de noviembre, pero lo hizo público hasta el 14 de diciembre. Se ampara en la norma europea de protección de datos, que permite no avisar a los afectados cuando las medidas tomadas hacen improbable un riesgo alto. Sí informó a las autoridades.</li>
</ul>

<h2>Qué se sabe y qué no</h2>

<ul>
  <li><strong>Se sabe:</strong> la fecha, el tipo de datos expuestos y la cifra que da la empresa. Todo viene de su comunicado y de sus respuestas a la prensa.</li>
  <li><strong>No se sabe cómo entraron.</strong> No ha trascendido el mecanismo que usaron los atacantes.</li>
  <li><strong>La cifra real está en disputa.</strong> Fuentes bancarias citadas por El Confidencial hablan de entre dos y tres millones de tarjetas. Redsys sostiene que son unas 500,000. No hay confirmación oficial de la cifra más alta.</li>
  <li><strong>Los nombres, sin aclarar.</strong> Algunos medios reportan que también se expusieron nombres de titulares. Consultada por Xataka, Redsys lo niega.</li>
  <li><strong>Fraude:</strong> Redsys afirma que no ha identificado operaciones fraudulentas consumadas. El Confidencial señala que los bancos han bloqueado intentos de pago fraudulentos por entre 200 y 300 millones de euros; esa cifra tampoco está confirmada por la empresa.</li>
</ul>

<h2>Por qué le importa a una empresa mexicana</h2>

<ul>
  <li><strong>El golpe entró por el proveedor de pagos, no por la tienda.</strong> Ningún comercio hizo nada mal y aun así las tarjetas de sus clientes quedaron expuestas. Si cobras en línea, tu seguridad incluye la de tu pasarela.</li>
  <li><strong>Con número, vencimiento y CVV se puede intentar comprar.</strong> La aprobación del pago en la app del banco frena la mayoría de los intentos, pero no aplica en todos los comercios ni en todos los países.</li>
  <li><strong>El cliente le reclama a quien le vendió.</strong> Cuando llega el cargo no reconocido, la llamada es a tu empresa, y los contracargos los absorbe el comercio.</li>
  <li><strong>El silencio también cuesta.</strong> Dos semanas entre el ataque y el aviso público son hoy parte de la noticia. Decidir qué se comunica, a quién y cuándo se hace antes del incidente, no durante.</li>
</ul>

<h2>Qué hacer esta semana</h2>

<ol>
  <li><strong>Haz la lista de quién toca los datos de pago de tus clientes:</strong> pasarela, banco adquirente, plataforma de la tienda, complementos y scripts de terceros en la página de cobro.</li>
  <li><strong>Pregunta por escrito a tu pasarela</strong> en cuánto tiempo te avisa si sufre un incidente y qué dice tu contrato sobre eso.</li>
  <li><strong>Activa la autenticación reforzada (3D Secure)</strong> en todos los cobros en línea y revisa las reglas antifraude.</li>
  <li><strong>No guardes datos de tarjeta en tus sistemas.</strong> Ni en hojas de cálculo, ni en correos, ni en capturas de WhatsApp. Que el dato viva solo con la procesadora.</li>
  <li><strong>Revisa los contracargos de las últimas semanas</strong> y define quién contesta a clientes y con qué mensaje si tu proveedor reporta una brecha.</li>
</ol>

<h2>Por qué importan ISO/IEC 42001 e ISO 27001</h2>

<p>ISO 27001 es la norma de seguridad de la información y trata este caso de frente: pide evaluar a los proveedores que manejan tus datos, dejar en contrato sus obligaciones de seguridad y de aviso, y tener un procedimiento de respuesta a incidentes con responsables y tiempos. ISO/IEC 42001 es la norma de gestión de la inteligencia artificial y aplica el mismo criterio a los sistemas con IA que hoy cobran, detectan fraude y atienden clientes: saber qué hacen, con qué datos y quién responde si fallan.</p>

<p>En GH Specialist trabajamos con ese criterio, respaldado por la formación de Pedro Díaz en ambas normas.</p>

<h2>Cómo lo resolvemos en GH Specialist</h2>

<p><a href="../servicios/ciberseguridad-ia.html">Inspector Hacker</a> vigila todos los días lo que tu empresa tiene expuesto a internet, con accesos de solo lectura: servidores y puertos abiertos, fallas conocidas sin parchar, contraseñas filtradas y correos falsos a nombre de tu dominio. Cada mes una persona revisa contigo el reporte: una hoja para Dirección en español llano y otra técnica para tu equipo o tu proveedor. Es vigilancia continua, no un pentest. El arranque cuesta $2,000 USD una sola vez y los planes mensuales empiezan en $900 USD.</p>

<p>Y en <a href="../servicios/capacitaciones-ia-empresas.html">la consultoría de IA para empresas</a> desarrollamos e implementamos procesos nuevos con IA en cada departamento, incluido el de cobranza, para bajar costos y tiempos y subir la utilidad.</p>

<h2>Fuentes</h2>

<ul>
  <li><a href="https://www.bleepingcomputer.com/news/security/hackers-breach-redsys-payment-gateway-500-000-credit-cards-exposed/" target="_blank" rel="noopener">BleepingComputer: Hackers breach Redsys payment gateway, 500,000 credit cards exposed</a></li>
  <li><a href="https://www.xataka.com/seguridad/redsys-confirma-ciberataque-unas-500-000-tarjetas-bancarias-potencialmente-afectadas-espana" target="_blank" rel="noopener">Xataka: Redsys confirma un ciberataque: unas 500,000 tarjetas bancarias potencialmente afectadas en España (15 dic 2026)</a></li>
  <li><a href="https://www.vozpopuli.com/actualidad/redsys-reconoce-un-ciberataque-a-500000-tarjetas-de-credito-ocurrido-el-cyber-monday.html" target="_blank" rel="noopener">Vozpópuli: Redsys reconoce un ciberataque a 500.000 tarjetas de crédito ocurrido el Cyber Monday (15 dic 2026)</a></li>
</ul>
`,
  },
];
