import type { Lang, ServiceId } from './routes';

export interface Service {
  title: string;
  /** One line for cards. */
  short: string;
  /** Two or three sentences at the top of the detail page. */
  intro: string;
  forWho: string[];
  includes: string[];
  steps: { title: string; text: string }[];
  result: string;
}

export const services: Record<Lang, Record<ServiceId, Service>> = {
  es: {
    review: {
      title: 'Diagnóstico del negocio',
      short: 'Analizamos cómo funciona hoy su empresa y le entregamos un plan claro con prioridades y plazos.',
      intro:
        'Antes de cambiar nada, hay que entender bien cómo funciona su empresa. Revisamos sus números, sus procesos, su equipo y sus herramientas, y le entregamos un informe claro con lo que funciona, lo que no y por dónde empezar.',
      forWho: [
        'Empresas que crecen y sienten que han perdido el control del día a día.',
        'Propietarios que quieren una opinión externa e independiente antes de invertir.',
        'Negocios que trabajan con hojas de cálculo, papeles y programas que no se hablan entre sí.',
      ],
      includes: [
        'Reuniones con la dirección y con las personas clave del equipo.',
        'Revisión de las cifras: ingresos, costes, márgenes y tesorería.',
        'Análisis de los procesos y de las herramientas que utiliza hoy.',
        'Informe por escrito, en lenguaje claro, con prioridades y plazos.',
        'Presentación de resultados y propuesta de próximos pasos.',
      ],
      steps: [
        { title: 'Primera reunión', text: 'Conocemos su empresa y acordamos el alcance del diagnóstico.' },
        { title: 'Análisis', text: 'Revisamos datos, procesos y herramientas, y hablamos con su equipo.' },
        { title: 'Informe', text: 'Le entregamos y explicamos el informe con un plan de acción.' },
      ],
      result: 'Una visión clara de su empresa y un plan concreto para mejorarla.',
    },
    platform: {
      title: 'Plataforma de gestión a medida',
      short: 'Un único sistema para web, clientes, citas, equipo, facturación e informes, diseñado para su negocio.',
      intro:
        'Diseñamos y construimos una plataforma propia que reúne en un solo lugar todo lo que su empresa necesita para funcionar. Sin programas sueltos, sin duplicar datos y adaptada a cómo trabaja usted, no al revés.',
      forWho: [
        'Empresas de servicios con muchos clientes, citas o personal en ruta.',
        'Negocios que han superado las herramientas genéricas.',
        'Grupos con varias empresas que necesitan una visión común.',
      ],
      includes: [
        'Página web conectada con la plataforma.',
        'Gestión de clientes, contratos y comunicaciones.',
        'Agenda, citas y planificación del equipo.',
        'Facturación, cobros e informes, preparada para VeriFactu.',
        'Área privada para clientes y para empleados.',
        'Formación a su equipo y puesta en marcha acompañada.',
      ],
      steps: [
        { title: 'Diseño', text: 'Definimos con usted qué debe hacer la plataforma y cómo trabajará su equipo.' },
        { title: 'Construcción', text: 'Desarrollamos la plataforma por fases y la revisa en cada una.' },
        { title: 'Puesta en marcha', text: 'Migramos sus datos, formamos a su equipo y arrancamos juntos.' },
        { title: 'Mejora continua', text: 'Seguimos mejorándola a medida que su empresa crece.' },
      ],
      result: 'Toda su empresa en un solo sistema, con la información al día y accesible desde cualquier lugar.',
    },
    lease: {
      title: 'Plataforma en alquiler',
      short: 'Nosotros construimos y mantenemos la plataforma; usted paga una cuota mensual con todo incluido.',
      intro:
        'Si prefiere no hacer una gran inversión inicial, puede disponer de su plataforma mediante una cuota mensual. Nosotros la construimos, la alojamos, la mantenemos y la actualizamos; usted solo se ocupa de su negocio.',
      forWho: [
        'Empresas que quieren una plataforma profesional sin una inversión inicial elevada.',
        'Negocios que no tienen ni quieren tener un departamento técnico.',
        'Empresas que prefieren un coste mensual fijo y previsible.',
      ],
      includes: [
        'Diseño y construcción de la plataforma adaptada a su negocio.',
        'Alojamiento seguro en servidores europeos.',
        'Copias de seguridad y actualizaciones de seguridad.',
        'Soporte técnico y pequeñas mejoras incluidas.',
        'Cuota mensual fija y sin sorpresas.',
      ],
      steps: [
        { title: 'Propuesta', text: 'Definimos lo que necesita y le enviamos una cuota mensual cerrada.' },
        { title: 'Construcción', text: 'Preparamos la plataforma y la dejamos lista para su equipo.' },
        { title: 'Servicio continuo', text: 'La mantenemos, la actualizamos y le damos soporte cada mes.' },
      ],
      result: 'Una plataforma profesional funcionando, sin inversión inicial y con un coste mensual conocido.',
    },
    ai: {
      title: 'Inteligencia artificial y automatización',
      short: 'Asistentes virtuales, seguimiento automático de clientes y menos trabajo administrativo.',
      intro:
        'Muchas tareas que hoy consumen horas a su equipo se pueden automatizar. Aplicamos la inteligencia artificial de forma práctica y segura, donde realmente ahorra tiempo o mejora la atención a sus clientes.',
      forWho: [
        'Empresas que reciben muchas consultas repetidas por teléfono, correo o WhatsApp.',
        'Equipos que dedican demasiado tiempo a tareas administrativas.',
        'Negocios que quieren responder a sus clientes las 24 horas.',
      ],
      includes: [
        'Asistentes virtuales para atender consultas de clientes.',
        'Respuestas y recordatorios automáticos por correo, SMS o WhatsApp.',
        'Automatización de tareas repetitivas y de traspaso de datos.',
        'Integración con su plataforma y con las herramientas que ya utiliza.',
        'Uso responsable de los datos, conforme a la normativa europea.',
      ],
      steps: [
        { title: 'Detectar', text: 'Identificamos qué tareas se pueden automatizar con mayor beneficio.' },
        { title: 'Implantar', text: 'Configuramos y probamos las automatizaciones con su equipo.' },
        { title: 'Medir', text: 'Comprobamos el tiempo ahorrado y ajustamos lo necesario.' },
      ],
      result: 'Menos trabajo repetitivo, respuestas más rápidas y un equipo centrado en lo importante.',
    },
    management: {
      title: 'Dirección bajo demanda',
      short: 'Dirección general u operativa a tiempo parcial para empresas que necesitan liderazgo.',
      intro:
        'A veces una empresa no necesita más consejos, sino a alguien que tome las riendas. Asumimos la dirección general u operativa a tiempo parcial, durante el tiempo que haga falta, con la experiencia de quien dirige sus propias empresas.',
      forWho: [
        'Propietarios que quieren dejar de ocuparse del día a día.',
        'Empresas en una etapa de crecimiento, cambio o reorganización.',
        'Negocios que necesitan dirección pero aún no pueden incorporar un director a tiempo completo.',
      ],
      includes: [
        'Dirección de la operativa diaria y del equipo.',
        'Presupuestos, seguimiento de resultados e informes a la propiedad.',
        'Relación con bancos, gestoría, proveedores y clientes clave.',
        'Puesta en marcha de procesos y sistemas de gestión.',
        'Dedicación acordada por días o por meses.',
      ],
      steps: [
        { title: 'Acuerdo', text: 'Definimos objetivos, dedicación y forma de informar a la propiedad.' },
        { title: 'Dirección', text: 'Nos incorporamos a la empresa y dirigimos con usted.' },
        { title: 'Relevo', text: 'Cuando la empresa está lista, preparamos el relevo ordenado.' },
      ],
      result: 'Una empresa bien dirigida y una propiedad que recupera su tiempo.',
    },
  },
  en: {
    review: {
      title: 'Business review',
      short: 'We look at how your company runs today and give you a clear plan with priorities and timings.',
      intro:
        'Before changing anything, you need to understand how your company really works. We review your numbers, processes, team and tools, and give you a clear report on what works, what does not and where to start.',
      forWho: [
        'Growing companies that feel they have lost control of the day to day.',
        'Owners who want an independent outside view before investing.',
        'Businesses running on spreadsheets, paper and software that does not talk to each other.',
      ],
      includes: [
        'Meetings with management and key members of the team.',
        'A review of the numbers: revenue, costs, margins and cash flow.',
        'Analysis of your processes and the tools you use today.',
        'A written report in plain language, with priorities and timings.',
        'A presentation of the findings and proposed next steps.',
      ],
      steps: [
        { title: 'First meeting', text: 'We get to know your company and agree the scope of the review.' },
        { title: 'Analysis', text: 'We review data, processes and tools, and talk to your team.' },
        { title: 'Report', text: 'We deliver and explain the report with an action plan.' },
      ],
      result: 'A clear picture of your company and a concrete plan to improve it.',
    },
    platform: {
      title: 'Custom business platform',
      short: 'One system for website, clients, bookings, team, invoicing and reporting, designed for your business.',
      intro:
        'We design and build your own platform that brings everything your company needs into one place. No separate programs, no duplicated data, and built around the way you work, not the other way round.',
      forWho: [
        'Service companies with many clients, appointments or staff on the road.',
        'Businesses that have outgrown generic software.',
        'Groups of companies that need one shared view.',
      ],
      includes: [
        'A website connected to the platform.',
        'Client, contract and communication management.',
        'Calendar, bookings and team scheduling.',
        'Invoicing, payments and reporting, ready for VeriFactu.',
        'Private areas for clients and for staff.',
        'Training for your team and a supported launch.',
      ],
      steps: [
        { title: 'Design', text: 'Together we define what the platform must do and how your team will use it.' },
        { title: 'Build', text: 'We build the platform in stages and you review each one.' },
        { title: 'Launch', text: 'We move your data across, train your team and go live together.' },
        { title: 'Keep improving', text: 'We keep improving it as your company grows.' },
      ],
      result: 'Your whole company in one system, with up-to-date information you can reach from anywhere.',
    },
    lease: {
      title: 'Platform lease',
      short: 'We build and maintain the platform; you pay one monthly fee with everything included.',
      intro:
        'If you would rather not make a large upfront investment, you can have your platform for a monthly fee. We build it, host it, maintain it and keep it up to date; you focus on your business.',
      forWho: [
        'Companies that want a professional platform without a large upfront cost.',
        'Businesses that do not have, or want, a technical department.',
        'Companies that prefer a fixed, predictable monthly cost.',
      ],
      includes: [
        'Design and build of a platform tailored to your business.',
        'Secure hosting on European servers.',
        'Backups and security updates.',
        'Technical support and small improvements included.',
        'A fixed monthly fee with no surprises.',
      ],
      steps: [
        { title: 'Proposal', text: 'We define what you need and send you a fixed monthly fee.' },
        { title: 'Build', text: 'We set up the platform and get it ready for your team.' },
        { title: 'Ongoing service', text: 'We maintain it, update it and support you every month.' },
      ],
      result: 'A professional platform up and running, with no upfront investment and a known monthly cost.',
    },
    ai: {
      title: 'AI and automation',
      short: 'Virtual assistants, automatic client follow-up and less admin work.',
      intro:
        'Many tasks that take your team hours today can be automated. We use artificial intelligence in a practical, safe way, where it genuinely saves time or improves the service your clients receive.',
      forWho: [
        'Companies that get many repeated questions by phone, email or WhatsApp.',
        'Teams that spend too much time on admin.',
        'Businesses that want to answer clients 24 hours a day.',
      ],
      includes: [
        'Virtual assistants to answer client questions.',
        'Automatic replies and reminders by email, SMS or WhatsApp.',
        'Automation of repetitive tasks and data entry.',
        'Integration with your platform and the tools you already use.',
        'Responsible use of data, in line with European rules.',
      ],
      steps: [
        { title: 'Find', text: 'We identify which tasks give the biggest gain when automated.' },
        { title: 'Set up', text: 'We configure and test the automations with your team.' },
        { title: 'Measure', text: 'We check the time saved and adjust where needed.' },
      ],
      result: 'Less repetitive work, faster replies and a team focused on what matters.',
    },
    management: {
      title: 'Management on demand',
      short: 'Part-time general or operations management for companies that need leadership.',
      intro:
        'Sometimes a company does not need more advice, it needs someone to take charge. We take on general or operations management part time, for as long as needed, with the experience of someone who runs their own companies.',
      forWho: [
        'Owners who want to step back from the day to day.',
        'Companies going through growth, change or reorganisation.',
        'Businesses that need leadership but cannot yet hire a full-time director.',
      ],
      includes: [
        'Management of day-to-day operations and the team.',
        'Budgets, performance tracking and reports to the owners.',
        'Relationships with banks, accountants, suppliers and key clients.',
        'Putting management processes and systems in place.',
        'An agreed commitment, by days or by months.',
      ],
      steps: [
        { title: 'Agreement', text: 'We agree goals, time commitment and how we report to the owners.' },
        { title: 'Leadership', text: 'We join the company and run it alongside you.' },
        { title: 'Handover', text: 'When the company is ready, we prepare an orderly handover.' },
      ],
      result: 'A well-run company, and owners who get their time back.',
    },
  },
};
