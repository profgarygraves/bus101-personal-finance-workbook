/**
 * modules.es.ts — Spanish translations of the module content. Keyed by module
 * id; merged over the English base by getLocalizedModule() in modules.ts when
 * the language is set to Spanish. Option order and answerIndex mirror the
 * English source so quiz answers stay correct.
 */
import type { ModuleDef } from "./modules";

type EsModule = Partial<
  Pick<
    ModuleDef,
    | "title"
    | "blurb"
    | "objectives"
    | "concepts"
    | "reflectionPrompts"
    | "aiTopic"
    | "aiAsks"
    | "knowledgeCheck"
    | "planBlock"
    | "resources"
  >
>;

export const MODULES_ES: Record<string, EsModule> = {
  M0: {
    title: "Bienvenida y mentalidad financiera",
    blurb: "Por qué importan las finanzas personales y las creencias que traes sobre el dinero.",
    objectives: [
      "Identificar tu historia y creencias personales sobre el dinero.",
      "Distinguir necesidades de deseos.",
      "Establecer expectativas para el recorrido del cuaderno.",
    ],
    concepts: [
      "Una meta es un sueño con fecha límite. Este cuaderno convierte tus deseos en un plan escrito y respaldado por números.",
      "Las necesidades son lo que debes tener para vivir (comida, vivienda básica, transporte al trabajo). Los deseos hacen la vida mejor, pero podrías vivir sin ellos. Cuando el dinero escasea, las necesidades van primero.",
      "Tu 'historia con el dinero' —lo que viste y sentiste sobre el dinero al crecer— moldea cómo gastas y ahorras hoy. Nombrarla es el primer paso para cambiarla.",
    ],
    reflectionPrompts: [
      "¿Cómo se sentía el dinero en tu hogar mientras crecías?",
      "Nombra un hábito con el dinero que te gustaría cambiar este semestre.",
    ],
    aiTopic: "reflexionar sobre tu mentalidad financiera y fijar una intención de aprendizaje",
    aiAsks: [
      "Hazme preguntas reflexivas de seguimiento sobre mi historia con el dinero.",
      "Sugiéreme un pequeño hábito que pueda formar este semestre.",
    ],
    knowledgeCheck: [
      {
        q: "¿Cuál de estas es una NECESIDAD y no un deseo?",
        options: ["Una suscripción de streaming", "Los comestibles", "Jeans de diseñador", "Un boleto de concierto"],
        answerIndex: 1,
        explanation: "Los comestibles son esenciales para vivir; los demás son deseos.",
      },
      {
        q: "'Una meta es un sueño con ____.'",
        options: ["presupuesto", "fecha límite", "hoja de cálculo", "deseo"],
        answerIndex: 1,
        explanation: "Una fecha límite convierte un deseo vago en una meta que puedes planear.",
      },
      {
        q: "Cuando el dinero escasea, ¿qué debe ir primero?",
        options: ["Deseos", "Necesidades", "Suscripciones", "Entretenimiento"],
        answerIndex: 1,
        explanation: "Las necesidades (comida, vivienda, transporte al trabajo) van antes que los deseos.",
      },
      {
        q: "Tu 'historia con el dinero' se refiere a:",
        options: ["Tu puntaje de crédito", "Las creencias y experiencias sobre el dinero con las que creciste", "Tu saldo bancario", "Una app de presupuesto"],
        answerIndex: 1,
        explanation: "Son las actitudes sobre el dinero que absorbiste al crecer.",
      },
    ],
    planBlock: "Narrativa de mi historia con el dinero",
    resources: [
      { label: "MyMoney.gov", url: "https://www.mymoney.gov", note: "El centro del gobierno de EE. UU. para educación financiera." },
      { label: "CFPB — Oficina de Protección Financiera del Consumidor", url: "https://www.consumerfinance.gov/es/", note: "Guías en lenguaje sencillo sobre cada tema de dinero." },
    ],
  },

  M1: {
    title: "Fijar metas",
    blurb: "Escribe metas específicas y con fecha en las cinco áreas de tu vida.",
    objectives: [
      "Escribir metas financieras SMART (específicas, medibles y con fecha).",
      "Clasificar metas en carrera, comunidad, educación, familia y vida personal.",
      "Priorizar tus metas principales.",
    ],
    concepts: [
      "Una meta débil: 'Quiero pagar mis tarjetas de crédito.' Una meta fuerte: 'Bajar el saldo de mi tarjeta a $1,000 para diciembre y pagarla por completo en 18 meses.'",
      "Las buenas metas son específicas y con plazo. Siempre añade un monto y una fecha límite.",
      "Reparte tus metas en cinco áreas: Carrera, Comunidad/Religión, Educación, Familia y Personal.",
    ],
    reflectionPrompts: ["¿Qué meta, si la lograras, cambiaría más tu vida? ¿Por qué?"],
    aiTopic: "convertir metas vagas en metas SMART específicas y con fecha, y un plan de acción",
    aiAsks: [
      "Reescribe cada una de mis metas para que sean específicas, medibles y con fecha.",
      "Arma un plan de acción sencillo mes a mes para mi meta más importante.",
    ],
    knowledgeCheck: [
      {
        q: "¿Cuál es la meta más fuerte?",
        options: ["Ahorrar más dinero.", "Salir de deudas pronto.", "Ahorrar $1,500 para un fondo de emergencia para junio próximo.", "Ser mejor con el dinero."],
        answerIndex: 2,
        explanation: "Nombra un monto y una fecha límite: específica y con plazo.",
      },
      {
        q: "¿En cuántas áreas de la vida sugiere el cuaderno repartir tus metas?",
        options: ["2", "3", "5", "10"],
        answerIndex: 2,
        explanation: "Carrera, Comunidad, Educación, Familia y Personal.",
      },
      {
        q: "Una meta SMART debe incluir un número y una:",
        options: ["Emoción", "Fecha límite", "Categoría", "App"],
        answerIndex: 1,
        explanation: "Una fecha límite hace que la meta tenga plazo.",
      },
    ],
    planBlock: "Lista de metas (Sección Uno del proyecto final)",
  },

  M2: {
    title: "Presupuesto",
    blurb: "Arma un presupuesto por categorías y aplica la regla 50/30/20.",
    objectives: [
      "Armar un presupuesto mensual por categorías.",
      "Aplicar el marco 50/30/20.",
      "Detectar fugas comunes del presupuesto.",
    ],
    concepts: [
      "Un presupuesto es un plan para tu dinero antes de gastarlo. Primero registra el gasto real, luego fija metas.",
      "La regla 50/30/20: intenta destinar ~50% de tu salario neto a necesidades, ~30% a deseos y ~20% a ahorro y pago de deudas.",
      "Las fugas pequeñas hunden presupuestos: suscripciones sin usar, comer fuera con frecuencia, cargos por atraso y compras impulsivas. Encuéntralas antes de que te encuentren.",
    ],
    reflectionPrompts: ["¿Qué categoría de gasto te sorprendió más y por qué?"],
    aiTopic: "revisar tu presupuesto y encontrar lugares realistas para ahorrar",
    aiAsks: ["Revisa mi presupuesto y señala mis tres mayores oportunidades de ahorro.", "Sugiere metas 50/30/20 según mis ingresos."],
    knowledgeCheck: [
      {
        q: "Según 50/30/20, ¿qué porción va aproximadamente a ahorro y pago de deudas?",
        options: ["50%", "30%", "20%", "10%"],
        answerIndex: 2,
        explanation: "El 20% es la meta para ahorro y pago de deudas.",
      },
      {
        q: "Según 50/30/20, cerca del 50% del salario neto va a:",
        options: ["Deseos", "Necesidades", "Ahorro", "Solo deudas"],
        answerIndex: 1,
        explanation: "~50% necesidades, ~30% deseos, ~20% ahorro/deudas.",
      },
      {
        q: "¿Cuál es una fuga común del presupuesto?",
        options: ["Pagar la renta", "Suscripciones sin usar", "Ahorrar automáticamente", "Ganar intereses"],
        answerIndex: 1,
        explanation: "Las suscripciones olvidadas drenan el presupuesto en silencio.",
      },
    ],
    planBlock: "Presupuesto de trabajo",
    resources: [
      { label: "CFPB — Hoja y consejos de presupuesto", url: "https://www.consumerfinance.gov/es/", note: "Hojas gratuitas y una explicación del 50/30/20." },
      { label: "America Saves", url: "https://americasaves.org", note: "Sin fines de lucro; haz un plan de ahorro y toma el compromiso." },
    ],
  },

  M3: {
    title: "Flujo de efectivo e ingresos/gastos",
    blurb: "Registra lo que entra y sale, y halla tu excedente mensual.",
    objectives: [
      "Armar un estado de ingresos y gastos.",
      "Calcular el excedente o déficit mensual.",
      "Explicar por qué el flujo de efectivo positivo impulsa cada meta.",
    ],
    concepts: [
      "Flujo de efectivo = ingresos totales menos gastos totales. Un excedente significa dinero para ahorrar o invertir; un déficit significa que te estás atrasando.",
      "Un estado de ingresos y gastos lista cada entrada y salida del mes para que nada se esconda.",
      "El flujo de efectivo positivo es el combustible de toda otra meta: pagar deudas, un fondo de emergencia, invertir. Sin él, los planes se estancan.",
    ],
    reflectionPrompts: ["¿Tu flujo de efectivo mensual es positivo o negativo ahora? ¿Cuál es un cambio para mejorarlo en $50?"],
    aiTopic: "mejorar tu flujo de efectivo mensual",
    aiAsks: ["Con mis ingresos y gastos, sugiere formas específicas de pasar de déficit a excedente.", "Ayúdame a armar un plan realista para liberar $100 al mes."],
    knowledgeCheck: [
      {
        q: "Tus ingresos son $2,000 y tus gastos $2,300. Tienes un:",
        options: ["excedente de $300", "déficit de $300", "presupuesto equilibrado", "flujo de $4,300"],
        answerIndex: 1,
        explanation: "El gasto supera al ingreso por $300: un déficit.",
      },
      {
        q: "El flujo de efectivo es igual a:",
        options: ["Ingresos + gastos", "Ingresos − gastos", "Activos − pasivos", "Ingresos × gastos"],
        answerIndex: 1,
        explanation: "El flujo de efectivo es ingresos menos gastos.",
      },
      {
        q: "El flujo de efectivo positivo importa porque:",
        options: ["Baja tu puntaje de crédito", "Financia el ahorro, la inversión y el pago de deudas", "Aumenta tus impuestos", "Lo exige la ley"],
        answerIndex: 1,
        explanation: "El excedente es el combustible de toda otra meta financiera.",
      },
    ],
    planBlock: "Estado actual de flujo de efectivo",
  },

  M4: {
    title: "Bancos y cuentas básicas",
    blurb: "Elige las cuentas correctas, evita comisiones y lleva buen registro.",
    objectives: [
      "Comparar cuentas de cheques, ahorro y de mercado monetario.",
      "Identificar y evitar comisiones bancarias comunes.",
      "Guardar un registro seguro de tus cuentas y tarjetas.",
    ],
    concepts: [
      "La cuenta de cheques es para gastar, la de ahorro para metas, y una cuenta de ahorro de alto rendimiento o de mercado monetario gana más interés sobre el efectivo que no necesitas de inmediato.",
      "Cuidado con las comisiones por sobregiro, mantenimiento mensual, cajero y saldo mínimo. Las cooperativas de crédito y los bancos en línea suelen cobrar menos.",
      "Guarda un registro seguro (fuera de línea) de números de cuenta y tarjetas. Si pierdes la cartera, sabrás exactamente qué cancelar.",
    ],
    reflectionPrompts: ["¿Qué comisiones, si acaso, has pagado en el último año, y cómo podrías evitarlas?"],
    aiTopic: "elegir cuentas y reducir comisiones bancarias",
    aiAsks: ["Ayúdame a decidir qué mezcla de cuentas de cheques y ahorro se ajusta a mi situación.", "Enumera preguntas que debería hacer antes de abrir una cuenta nueva."],
    knowledgeCheck: [
      {
        q: "¿Qué cuenta suele ser mejor para un fondo de emergencia que casi no tocas?",
        options: ["Cuenta de cheques", "Ahorro de alto rendimiento", "Efectivo bajo el colchón", "Tarjeta de regalo"],
        answerIndex: 1,
        explanation: "El ahorro de alto rendimiento mantiene el dinero accesible y gana más interés.",
      },
      {
        q: "¿Cuál es una comisión que debes vigilar?",
        options: ["Interés ganado", "Comisión por sobregiro", "Depósito directo", "Una app móvil"],
        answerIndex: 1,
        explanation: "Las comisiones por sobregiro, mantenimiento y cajero se acumulan.",
      },
      {
        q: "Las cuentas de cheques son principalmente para:",
        options: ["Metas a largo plazo", "El gasto diario", "El retiro", "Invertir"],
        answerIndex: 1,
        explanation: "La de cheques es para gastar; la de ahorro para metas.",
      },
    ],
    planBlock: "Lista de configuración bancaria",
    resources: [
      { label: "NCUA — Encuentra una cooperativa de crédito cerca", url: "https://mapping.ncua.gov/findacreditunion", note: "Busca una cooperativa de crédito local para unirte.", local: true },
      { label: "FDIC BankFind", url: "https://banks.data.fdic.gov/bankfind-suite/bankfind", note: "Confirma que un banco tenga seguro de la FDIC." },
      { label: "CFPB — Abrir una cuenta bancaria", url: "https://www.consumerfinance.gov/es/", note: "Qué buscar y cómo evitar comisiones." },
    ],
  },

  M5: {
    title: "Puntajes de crédito",
    blurb: "Qué es un puntaje de crédito, cómo se forma y cómo mejorar el tuyo.",
    objectives: [
      "Explicar los cinco factores de un puntaje FICO.",
      "Identificar acciones que ayudan y perjudican tu puntaje.",
      "Enumerar pasos concretos para construir crédito.",
    ],
    concepts: [
      "Un puntaje FICO se forma con cinco factores: Historial de pagos (35%), Saldos/utilización (30%), Antigüedad del crédito (15%), Crédito nuevo (10%) y Tipos de crédito usados (10%).",
      "Qué perjudica: pagos atrasados, usar las tarjetas al máximo, abrir muchas cuentas a la vez. Qué NO afecta: ingresos, edad, raza, género o estado civil.",
      "Para construir crédito: paga cada cuenta a tiempo, mantén saldos bajos respecto a los límites y no cierres cuentas antiguas (reduce tu crédito disponible).",
    ],
    reflectionPrompts: ["¿Qué único hábito mejoraría más tu puntaje durante el próximo año?"],
    aiTopic: "entender y mejorar tu situación crediticia específica",
    aiAsks: ["Explica cómo se calcula mi puntaje de crédito usando mis números.", "Dame tres acciones concretas para mejorar mi puntaje este semestre."],
    knowledgeCheck: [
      {
        q: "¿Qué factor es la parte MÁS GRANDE de un puntaje FICO?",
        options: ["Antigüedad del crédito", "Historial de pagos", "Crédito nuevo", "Tipos de crédito"],
        answerIndex: 1,
        explanation: "El historial de pagos es el 35%: el factor más grande.",
      },
      {
        q: "¿Cuál NO afecta tu puntaje de crédito?",
        options: ["Tus ingresos", "Usar una tarjeta al máximo", "No pagar a tiempo", "Abrir muchas cuentas nuevas"],
        answerIndex: 0,
        explanation: "Los ingresos no forman parte del puntaje (aunque los prestamistas los consideran aparte).",
      },
      {
        q: "La utilización del crédito significa:",
        options: ["Cada cuánto revisas tu puntaje", "La parte de tu crédito disponible que estás usando", "Tus ingresos", "Tu edad"],
        answerIndex: 1,
        explanation: "Utilización es saldos ÷ límites de crédito; mantenla baja.",
      },
      {
        q: "Cerrar una tarjeta antigua puede dañar tu puntaje porque:",
        options: ["Sube tus ingresos", "Reduce tu crédito disponible", "Agrega una consulta", "Mejora tu mezcla"],
        answerIndex: 1,
        explanation: "Menos crédito disponible puede elevar tu utilización.",
      },
    ],
    planBlock: "Pasos de acción para el crédito",
    resources: [
      { label: "AnnualCreditReport.com", url: "https://www.annualcreditreport.com", note: "El ÚNICO sitio autorizado por el gobierno para tus reportes de crédito gratuitos." },
      { label: "CFPB — Reportes y puntajes de crédito", url: "https://www.consumerfinance.gov/es/", note: "Cómo funcionan los puntajes y cómo disputar errores." },
    ],
  },

  M6: {
    title: "Manejo de deudas",
    blurb: "Deuda buena vs. mala, y una estrategia de pago que sí funciona.",
    objectives: [
      "Distinguir la deuda buena de la mala.",
      "Comparar las estrategias avalancha y bola de nieve.",
      "Armar un cronograma concreto de pago de deudas.",
    ],
    concepts: [
      "La deuda buena puede crear riqueza o ingresos (educación, una casa, un auto para llegar al trabajo). La deuda mala financia cosas que pierden valor rápido (vacaciones, comidas, compras impulsivas).",
      "La avalancha paga primero la deuda de mayor interés: ahorra más dinero. La bola de nieve paga primero el saldo más pequeño: crea impulso y motivación.",
      "Señales de demasiada deuda: pagar solo el mínimo, estar cerca de tus límites de crédito o usar adelantos de efectivo para pagar otras cuentas.",
    ],
    reflectionPrompts: ["¿Qué estrategia te queda mejor: avalancha (menor costo) o bola de nieve (más motivación)? ¿Por qué?"],
    aiTopic: "armar un plan de pago de deudas a tu medida",
    aiAsks: ["Compara avalancha vs. bola de nieve para mis deudas y recomiéndame una.", "Arma un cronograma de pago mes a mes con mi presupuesto."],
    knowledgeCheck: [
      {
        q: "El método avalancha paga primero, ¿cuál deuda?",
        options: ["El saldo más pequeño", "La tasa de interés más alta", "La deuda más nueva", "El saldo más grande"],
        answerIndex: 1,
        explanation: "La avalancha ataca primero el APR más alto para minimizar el interés total.",
      },
      {
        q: "El método bola de nieve ataca primero, ¿cuál deuda?",
        options: ["La tasa de interés más alta", "El saldo más pequeño", "El saldo más grande", "La deuda más nueva"],
        answerIndex: 1,
        explanation: "La bola de nieve paga primero el saldo más pequeño para dar impulso.",
      },
      {
        q: "¿Cuál es un ejemplo de 'deuda buena'?",
        options: ["Unas vacaciones con la tarjeta", "Un préstamo para educación relevante al empleo", "Comer fuera", "Compras impulsivas"],
        answerIndex: 1,
        explanation: "La deuda buena puede crear ingresos o riqueza con el tiempo.",
      },
    ],
    planBlock: "Plan de pago de deudas",
    resources: [
      { label: "NFCC — Asesoría de crédito gratuita o de bajo costo", url: "https://www.nfcc.org", note: "Asesores sin fines de lucro que ayudan a armar un plan de pago." },
      { label: "CFPB — Manejar la deuda", url: "https://www.consumerfinance.gov/es/", note: "Conoce tus derechos y tus opciones." },
    ],
  },

  M7: {
    title: "Préstamos estudiantiles",
    blurb: "Entiende tus préstamos y elige una estrategia de pago inteligente.",
    objectives: [
      "Distinguir préstamos federales subsidiados de no subsidiados.",
      "Comparar el pago estándar vs. el basado en ingresos.",
      "Estimar tu pago mensual y el interés total.",
    ],
    concepts: [
      "Los préstamos federales subsidiados no acumulan interés mientras estás en la escuela; los no subsidiados sí. Los préstamos federales suelen superar a los privados en flexibilidad y protecciones.",
      "El pago estándar es fijo a 10 años. Los planes basados en ingresos bajan los pagos según tu ingreso, pero pueden costar más interés con el tiempo.",
      "Conoce siempre tu administrador (servicer), saldo y tasa de interés. Pagar aunque sea un poco extra al principal acorta el préstamo.",
    ],
    reflectionPrompts: ["¿Cuál es tu saldo total aproximado de préstamos estudiantiles y qué pago mensual te resultaría manejable tras graduarte?"],
    aiTopic: "elegir una estrategia de pago de préstamos estudiantiles",
    aiAsks: ["Explica mis opciones de pago en lenguaje sencillo para mi saldo.", "Muestra cómo pagar extra cada mes cambia mi tiempo de liquidación."],
    knowledgeCheck: [
      {
        q: "¿Qué préstamo NO acumula interés mientras estás en la escuela?",
        options: ["Federal no subsidiado", "Federal subsidiado", "Préstamo privado", "Tarjeta de crédito"],
        answerIndex: 1,
        explanation: "Los federales subsidiados tienen el interés cubierto mientras estás inscrito.",
      },
      {
        q: "Los préstamos federales suelen ofrecer más ___ que los privados.",
        options: ["Interés", "Flexibilidad y protecciones", "Comisiones", "Riesgo"],
        answerIndex: 1,
        explanation: "Los federales tienen planes basados en ingresos y otras protecciones.",
      },
      {
        q: "Pagar extra al principal cada mes:",
        options: ["Alarga el préstamo", "Acorta el préstamo", "Sube la tasa", "No tiene efecto"],
        answerIndex: 1,
        explanation: "El principal extra reduce el saldo y el interés total.",
      },
    ],
    planBlock: "Estrategia de préstamos estudiantiles",
    resources: [
      { label: "Federal Student Aid (studentaid.gov)", url: "https://studentaid.gov/es/", note: "Consulta tus préstamos federales, administrador y planes de pago." },
      { label: "Simulador de préstamos", url: "https://studentaid.gov/loan-simulator/", note: "Compara planes de pago y pagos mensuales." },
      { label: "Fullerton College — Ayuda Financiera", url: "https://financialaid.fullcoll.edu/", note: "La oficina de ayuda financiera de tu campus: becas, préstamos y ayuda para solicitar." },
    ],
  },

  M8: {
    title: "Impuestos",
    blurb: "Tramos, retención y lo que de verdad llega a tu cheque.",
    objectives: [
      "Explicar los tramos marginales de impuestos y la deducción estándar.",
      "Estimar el salario neto a partir del ingreso bruto.",
      "Distinguir una deducción de un crédito.",
    ],
    concepts: [
      "EE. UU. usa tramos marginales: solo el ingreso dentro de cada tramo se grava a esa tasa, así que un aumento nunca reduce tu salario neto.",
      "La deducción estándar reduce el ingreso gravable antes de aplicar los tramos. La mayoría de los estudiantes la toman en lugar de detallar.",
      "Una deducción reduce el ingreso gravable; un crédito reduce tu factura de impuestos dólar por dólar. Los créditos (como los educativos) suelen valer más.",
    ],
    reflectionPrompts: ["¿Te sorprendió la diferencia entre el pago bruto y el neto? ¿Qué significa eso para tu presupuesto?"],
    aiTopic: "entender tus impuestos y tu salario neto",
    aiAsks: ["Explica en términos simples mi impuesto federal estimado y mi salario neto.", "Enumera créditos fiscales para los que podría calificar un estudiante de colegio comunitario."],
    knowledgeCheck: [
      {
        q: "En un sistema marginal, un aumento que te lleva a un tramo más alto significa:",
        options: ["Todo tu ingreso se grava más", "Solo el ingreso del nuevo tramo se grava más", "Te llevas menos en total", "Tu deducción desaparece"],
        answerIndex: 1,
        explanation: "Solo la porción dentro del tramo más alto se grava a esa tasa.",
      },
      {
        q: "La deducción estándar:",
        options: ["Aumenta tu impuesto", "Reduce el ingreso gravable antes de los tramos", "Es un crédito fiscal", "Es solo para empresas"],
        answerIndex: 1,
        explanation: "Reduce el ingreso al que se aplican los tramos.",
      },
      {
        q: "¿Cuál reduce tu factura de impuestos dólar por dólar?",
        options: ["Una deducción", "Un crédito", "El ingreso bruto", "Un tramo"],
        answerIndex: 1,
        explanation: "Los créditos reducen el impuesto directamente; las deducciones reducen el ingreso gravable.",
      },
    ],
    planBlock: "Resumen de impuestos",
    resources: [
      { label: "IRS — sitio oficial", url: "https://www.irs.gov/es", note: "Formularios, estimador de retención y orientación." },
      { label: "IRS Free File", url: "https://www.irs.gov/es/filing/free-file-do-your-federal-taxes-for-free", note: "Presentación de impuestos gratis si calificas por ingresos." },
      { label: "Preparación gratuita de impuestos (VITA) cerca de ti", url: "https://www.irs.gov/es/individuals/free-tax-return-preparation-for-qualifying-taxpayers", note: "Ayuda gratuita y presencial para estudiantes e ingresos bajos.", local: true },
    ],
  },

  M9: {
    title: "Seguros",
    blurb: "Transfiere el riesgo para que un mal evento no arruine tus finanzas.",
    objectives: [
      "Explicar cómo el seguro transfiere el riesgo.",
      "Identificar qué coberturas necesitas de verdad ahora.",
      "Entender primas, deducibles y límites de cobertura.",
    ],
    concepts: [
      "El seguro cambia un costo pequeño y conocido (la prima) por protección contra una pérdida grande y desconocida. Es transferencia de riesgo, no una inversión.",
      "Prioriza cobertura para catástrofes que no podrías pagar tú: salud, responsabilidad civil de auto e inquilino. El seguro de vida importa más cuando otros dependen de tu ingreso.",
      "Un deducible más alto baja tu prima, pero pagas más de tu bolsillo al presentar un reclamo. Ajústalo a tu fondo de emergencia.",
    ],
    reflectionPrompts: ["¿Qué riesgo dañaría más tus finanzas ahora mismo si no tuvieras seguro?"],
    aiTopic: "decidir qué seguro necesitas de verdad",
    aiAsks: ["Según mi situación, ¿qué coberturas de seguro debería priorizar?", "Explícame la disyuntiva entre un deducible más alto y una prima más alta."],
    knowledgeCheck: [
      {
        q: "El seguro se describe mejor como:",
        options: ["Una forma de generar riqueza", "Transferir el riesgo de una gran pérdida por una prima pequeña", "Un tipo de cuenta de ahorro", "Un crédito fiscal"],
        answerIndex: 1,
        explanation: "El seguro transfiere el riesgo de una gran pérdida a cambio de una prima.",
      },
      {
        q: "Un deducible más alto suele significar:",
        options: ["Una prima más alta", "Una prima más baja", "Sin cobertura", "Más reclamos"],
        answerIndex: 1,
        explanation: "Pagas más de tu bolsillo, así que la prima baja.",
      },
      {
        q: "¿Qué cobertura importa más cuando otros dependen de tu ingreso?",
        options: ["De inquilino", "Seguro de vida", "Seguro de teléfono", "Seguro de viaje"],
        answerIndex: 1,
        explanation: "El seguro de vida protege a quienes dependen de tu ingreso.",
      },
    ],
    planBlock: "Lista de coberturas",
    resources: [
      { label: "CuidadoDeSalud.gov", url: "https://www.cuidadodesalud.gov", note: "Opciones de cobertura de salud e inscripción." },
      { label: "NAIC — Ayuda al consumidor de seguros", url: "https://content.naic.org/consumer.htm", note: "Fundamentos imparciales de auto, inquilino, vida y más." },
    ],
  },

  M10: {
    title: "Protección al consumidor y fraude",
    blurb: "Detecta estafas, protege tu identidad y conoce tus derechos.",
    objectives: [
      "Reconocer estafas comunes y señales de alerta.",
      "Protegerte del robo de identidad.",
      "Conocer tu derecho a disputar errores y revisar tu reporte de crédito.",
    ],
    concepts: [
      "Señales de una estafa: urgencia, pedir tarjetas de regalo o transferencias, ofertas 'demasiado buenas para ser verdad' y presión para actuar ya. Las instituciones legítimas no operan así.",
      "Tienes derecho a un reporte de crédito gratuito de cada buró cada año en annualcreditreport.com. Revísalo por cuentas que no abriste.",
      "Si ves un error o fraude, tienes derecho a disputarlo. Congela tu crédito para impedir que abran cuentas nuevas a tu nombre.",
    ],
    reflectionPrompts: ["¿Cuál es un paso que darás este mes para proteger tu identidad?"],
    aiTopic: "protegerte del fraude y el robo de identidad",
    aiAsks: ["Dame una lista personal para proteger mi identidad.", "Ayúdame a redactar qué hacer si me robaran la identidad."],
    knowledgeCheck: [
      {
        q: "¿Cuál es una señal clásica de estafa?",
        options: ["Un contrato por escrito", "Que te pidan pagar con tarjetas de regalo con urgencia", "Un reporte de crédito anual gratuito", "Un estado de cuenta bancario"],
        answerIndex: 1,
        explanation: "Exigir tarjetas de regalo o transferencias con urgencia es sello de las estafas.",
      },
      {
        q: "¿Cada cuánto puedes obtener un reporte de crédito gratuito de cada buró?",
        options: ["Nunca", "Al menos una vez al año", "Solo mensual con pago", "Solo si te niegan crédito"],
        answerIndex: 1,
        explanation: "Los reportes anuales gratuitos están en annualcreditreport.com.",
      },
      {
        q: "Congelar tu crédito ayuda a:",
        options: ["Subir tu puntaje", "Impedir que abran cuentas nuevas a tu nombre", "Pagar tus cuentas", "Quitar pagos atrasados"],
        answerIndex: 1,
        explanation: "Un congelamiento bloquea la apertura de crédito nuevo por estafadores.",
      },
    ],
    planBlock: "Plan de protección + registros",
    resources: [
      { label: "RobodeIdentidad.gov (FTC)", url: "https://www.robodeidentidad.gov", note: "Reporta el robo de identidad y obtén un plan de recuperación." },
      { label: "FTC — Reportar fraude", url: "https://reportefraude.ftc.gov", note: "Reporta estafas a la Comisión Federal de Comercio." },
      { label: "AnnualCreditReport.com", url: "https://www.annualcreditreport.com", note: "Revisa tus reportes por cuentas que no abriste." },
    ],
  },

  M11: {
    title: "Valor del dinero en el tiempo",
    blurb: "El motor de toda decisión financiera: un dólar hoy vs. después.",
    objectives: [
      "Calcular valor futuro y presente de una suma y de una anualidad.",
      "Interpretar qué significa el resultado para una decisión real.",
      "Ver cómo el interés compuesto premia empezar temprano.",
    ],
    concepts: [
      "El valor del dinero en el tiempo es la base de toda decisión financiera. Un dólar hoy vale más que uno mañana porque puede generar rendimiento.",
      "El Valor Futuro hace crecer una suma hacia adelante; el Valor Presente descuenta una suma futura a hoy. Una anualidad es una serie de pagos iguales.",
      "El interés compuesto es dramático a largo plazo: $4,000/año por 40 años al 12% se vuelve más de $3 millones. Empezar temprano importa más que empezar en grande.",
    ],
    reflectionPrompts: ["¿Cuánto tendrías al jubilarte si invirtieras $200/mes desde ahora? Pruébalo en la calculadora."],
    aiTopic: "aplicar el valor del dinero en el tiempo a una de tus metas reales",
    aiAsks: ["Con mi meta y plazo, muestra cuánto necesitaría ahorrar al mes para lograrla.", "Explica en lenguaje sencillo por qué empezar antes supera ahorrar más después."],
    knowledgeCheck: [
      {
        q: "Un dólar recibido hoy vale ___ un dólar recibido en cinco años.",
        options: ["menos que", "lo mismo que", "más que", "imposible de comparar"],
        answerIndex: 2,
        explanation: "El dólar de hoy puede invertirse y crecer, así que vale más.",
      },
      {
        q: "El valor futuro:",
        options: ["Descuenta dinero a hoy", "Hace crecer una suma hacia adelante", "Siempre es negativo", "Ignora el interés"],
        answerIndex: 1,
        explanation: "El VF proyecta una suma hacia adelante; el VP la trae a hoy.",
      },
      {
        q: "El interés compuesto premia a quienes:",
        options: ["Esperan hasta después", "Empiezan temprano", "Evitan invertir", "Solo ahorran una vez"],
        answerIndex: 1,
        explanation: "Empezar temprano le da al dinero más tiempo para componerse.",
      },
    ],
    planBlock: "Escenarios de VDT para tus metas",
    resources: [
      { label: "Investor.gov — Calculadora de interés compuesto", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator", note: "Ve el interés compuesto en acción (SEC)." },
    ],
  },

  M12: {
    title: "Ahorro y fondo de emergencia",
    blurb: "Págate primero y crea un colchón para las sorpresas de la vida.",
    objectives: [
      "Explicar 'págate primero' y la automatización.",
      "Dimensionar un fondo de emergencia para tu situación.",
      "Calcular el ahorro mensual necesario para lograr una meta.",
    ],
    concepts: [
      "Págate primero: automatiza una transferencia al ahorro el día de pago antes de poder gastarlo. Lo que no ves, no lo extrañas.",
      "Un fondo de emergencia de 3–6 meses de gastos esenciales te protege de endeudarte cuando surge lo inesperado. Empieza con un fondo inicial de $500–$1,000.",
      "Lograr una meta de ahorro es el valor del dinero en el tiempo al revés: elige un objetivo y una fecha, y la calculadora te dice el monto mensual.",
    ],
    reflectionPrompts: ["¿Cuál es tu meta de fondo de emergencia y qué monto mensual te lleva ahí en un año?"],
    aiTopic: "armar un plan de ahorro y un fondo de emergencia",
    aiAsks: ["Ayúdame a fijar una meta de fondo de emergencia para mi situación.", "Arma un plan de ahorro mensual realista para lograr mi meta."],
    knowledgeCheck: [
      {
        q: "Una meta común de fondo de emergencia es:",
        options: ["1 semana de gastos", "3–6 meses de gastos esenciales", "10 años de ingreso", "Lo que sobre"],
        answerIndex: 1,
        explanation: "3–6 meses de gastos esenciales es la guía estándar.",
      },
      {
        q: "'Págate primero' significa:",
        options: ["Pagar las cuentas al final", "Automatizar el ahorro antes de poder gastarlo", "Gastar y luego ahorrar lo que quede", "Pedir prestado para ahorrar"],
        answerIndex: 1,
        explanation: "Automatizar el ahorro el día de pago hace que se mantenga.",
      },
      {
        q: "Lograr una meta de ahorro para una fecha fija es:",
        options: ["Imposible de planear", "El valor del dinero en el tiempo al revés", "Solo para los ricos", "Un tipo de préstamo"],
        answerIndex: 1,
        explanation: "Elige objetivo + fecha y despeja el monto mensual.",
      },
    ],
    planBlock: "Plan de ahorro",
    resources: [
      { label: "America Saves", url: "https://americasaves.org", note: "Fija una meta de ahorro y automatízala." },
      { label: "CFPB — Ahorro y fondos de emergencia", url: "https://www.consumerfinance.gov/es/", note: "Cómo crear un fondo de emergencia inicial." },
    ],
  },

  M13: {
    title: "Inversión",
    blurb: "Riesgo, rendimiento, diversificación y el poder del interés compuesto.",
    objectives: [
      "Explicar la relación riesgo/rendimiento y la diversificación.",
      "Describir tipos comunes de cuentas y fondos indexados.",
      "Proyectar el crecimiento de una inversión en el tiempo.",
    ],
    concepts: [
      "Mayores rendimientos potenciales vienen con mayor riesgo. La diversificación —tener muchas inversiones— reduce el riesgo de que una sola te perjudique.",
      "Los fondos indexados de bajo costo te permiten tener todo el mercado de forma económica. El tiempo en el mercado suele ganarle a intentar cronometrarlo.",
      "Las cuentas con ventaja fiscal (Roth IRA, 401(k)) potencian el crecimiento. Incluso montos pequeños invertidos temprano se componen de forma dramática.",
    ],
    reflectionPrompts: ["Si invirtieras $100/mes desde ahora hasta jubilarte, ¿qué te sorprendió del resultado?"],
    aiTopic: "empezar a invertir como principiante",
    aiAsks: ["Explica los fondos indexados y cómo podría empezar a invertir con poco dinero.", "Proyecta el crecimiento de mi inversión y explica qué lo impulsa."],
    knowledgeCheck: [
      {
        q: "La diversificación sirve principalmente para:",
        options: ["Garantizar ganancias", "Reducir el riesgo de una sola inversión", "Evitar todos los impuestos", "Cronometrar el mercado"],
        answerIndex: 1,
        explanation: "Repartir el dinero entre inversiones baja el riesgo de una sola.",
      },
      {
        q: "Un fondo indexado de bajo costo te permite:",
        options: ["Elegir ganadores individuales", "Tener todo el mercado de forma económica", "Evitar todo riesgo", "Cronometrar el mercado"],
        answerIndex: 1,
        explanation: "Los fondos indexados dan diversificación amplia y de bajo costo.",
      },
      {
        q: "Mayores rendimientos potenciales suelen venir con:",
        options: ["Menor riesgo", "Mayor riesgo", "Sin riesgo", "Ganancias garantizadas"],
        answerIndex: 1,
        explanation: "El riesgo y el rendimiento se mueven juntos.",
      },
    ],
    planBlock: "Enfoque de inversión",
    resources: [
      { label: "Investor.gov (SEC)", url: "https://www.investor.gov", note: "Fundamentos imparciales para invertir y evitar estafas." },
      { label: "FINRA — Analizador de fondos", url: "https://tools.finra.org/fund_analyzer/", note: "Compara comisiones de fondos y su impacto a largo plazo." },
    ],
  },

  M14: {
    title: "Jubilación",
    blurb: "401(k), IRA, aporte del empleador y cuánto puedes retirar.",
    objectives: [
      "Describir las cuentas 401(k) e IRA y el aporte del empleador.",
      "Proyectar un fondo de jubilación.",
      "Estimar un retiro sostenible en la jubilación.",
    ],
    concepts: [
      "El aporte igualado (match) del 401(k) del empleador es dinero gratis: aporta siempre al menos lo suficiente para recibir el aporte completo.",
      "Una Roth IRA crece libre de impuestos; una IRA/401(k) tradicional da un ahorro fiscal ahora. Ambas premian décadas de interés compuesto.",
      "Tu fondo debe durar toda la jubilación. Una regla aproximada es retirar cerca del 4% al año, ajustado a tus propios números.",
    ],
    reflectionPrompts: ["¿A qué edad quieres jubilarte y qué ingreso mensual querrías entonces?"],
    aiTopic: "planear para la jubilación",
    aiAsks: ["Explica cómo se calcularon mi fondo y mis retiros.", "Dime el cambio más impactante que podría hacer para jubilarme cómodamente."],
    knowledgeCheck: [
      {
        q: "El aporte igualado del 401(k) del empleador se describe mejor como:",
        options: ["Un préstamo", "Dinero gratis que deberías aprovechar", "Una multa fiscal", "Un tipo de seguro"],
        answerIndex: 1,
        explanation: "El aporte igualado es dinero gratis: aporta lo suficiente para recibirlo completo.",
      },
      {
        q: "Una Roth IRA crece:",
        options: ["Libre de impuestos", "Con comisiones extra", "Solo para empleadores", "A un 1% fijo"],
        answerIndex: 0,
        explanation: "Los aportes Roth crecen y se retiran libres de impuestos en la jubilación.",
      },
      {
        q: "Una guía aproximada de retiro sostenible es cerca de:",
        options: ["0.5% al año", "4% al año", "20% al año", "50% al año"],
        answerIndex: 1,
        explanation: "La regla del ~4% es un punto de partida común.",
      },
    ],
    planBlock: "Proyección de jubilación",
    resources: [
      { label: "SSA — mi Seguro Social", url: "https://www.ssa.gov/myaccount/?lang=es", note: "Consulta tus beneficios futuros estimados del Seguro Social." },
      { label: "Investor.gov — Jubilación", url: "https://www.investor.gov/additional-resources/retirement-toolkit", note: "Fundamentos de 401(k), IRA y Roth." },
    ],
  },

  M15: {
    title: "Compras grandes (incl. auto)",
    blurb: "Costo total de propiedad y cómo financiar compras grandes con inteligencia.",
    objectives: [
      "Calcular el costo total de propiedad, no solo el precio de lista.",
      "Comparar financiar vs. pagar en efectivo.",
      "Estimar un pago de préstamo que puedas costear.",
    ],
    concepts: [
      "El precio es solo el comienzo. Un auto también cuesta seguro, combustible, mantenimiento, registro y depreciación: el costo total de propiedad.",
      "Financiar te deja comprar antes pero agrega interés. Un enganche mayor y un plazo más corto reducen el interés total.",
      "Pide prestado solo lo que cabe en tu presupuesto. Una guía común mantiene el pago del auto por debajo del ~10–15% del salario neto.",
    ],
    reflectionPrompts: ["Para tu próxima compra grande, ¿cuál es el costo total de propiedad realista, no solo el precio?"],
    aiTopic: "tomar una decisión inteligente sobre una compra grande",
    aiAsks: ["Ayúdame a estimar el costo total real de tener el auto que quiero.", "Dime si financiar o ahorrar tiene más sentido para mí."],
    knowledgeCheck: [
      {
        q: "El 'costo total de propiedad' de un auto incluye:",
        options: ["Solo el precio de compra", "Precio más seguro, combustible y mantenimiento", "Solo el pago del préstamo", "Solo el enganche"],
        answerIndex: 1,
        explanation: "Los costos de tener el auto van mucho más allá del precio de lista.",
      },
      {
        q: "Financiar una compra en vez de pagar en efectivo suele agregar:",
        options: ["Capital (equity)", "Costo por interés", "Créditos fiscales", "Una garantía"],
        answerIndex: 1,
        explanation: "Pedir prestado implica pagar interés con el tiempo.",
      },
      {
        q: "Un enganche mayor y un plazo más corto por lo general:",
        options: ["Suben el interés total", "Reducen el interés total", "Bajan tu puntaje de crédito", "No están permitidos"],
        answerIndex: 1,
        explanation: "Pedir menos por menos tiempo significa menos interés.",
      },
    ],
    planBlock: "Análisis de compra grande",
    resources: [
      { label: "CFPB — Préstamos de auto", url: "https://www.consumerfinance.gov/es/", note: "Busca financiamiento y evita trampas comunes." },
      { label: "FTC — Comprar un auto", url: "https://consumidor.ftc.gov/", note: "Qué saber antes de firmar." },
    ],
  },

  M16: {
    title: "Vivienda (rentar vs. comprar)",
    blurb: "Compara rentar contra comprar con matemáticas hipotecarias reales.",
    objectives: [
      "Comparar los costos reales de rentar vs. comprar.",
      "Entender lo básico de una hipoteca y el enganche.",
      "Estimar qué precio de casa es costeable para ti.",
    ],
    concepts: [
      "Comprar crea capital (equity) pero agrega impuesto predial, seguro, mantenimiento y costos de cierre. Rentar es flexible y predecible pero no crea capital.",
      "Un pago hipotecario incluye principal, interés, impuestos y seguro (PITI). Un enganche mayor baja tu pago y puede evitar seguro adicional.",
      "Rentar vs. comprar depende de cuánto te quedarás. Comprar suele convenir solo si te quedas varios años.",
    ],
    reflectionPrompts: ["¿Cuántos años te quedarías realmente en un lugar? ¿Cómo cambia eso la respuesta de rentar vs. comprar?"],
    aiTopic: "decidir si rentar o comprar",
    aiAsks: ["Con mis números, guíame sobre si es más inteligente rentar o comprar.", "Explica qué precio de casa podría costear de forma realista."],
    knowledgeCheck: [
      {
        q: "Comprar una casa suele superar a rentar financieramente cuando:",
        options: ["Te mudas cada año", "Te quedas varios años", "Nunca das mantenimiento", "Te saltas el enganche"],
        answerIndex: 1,
        explanation: "Los costos de comprar se recuperan al quedarte más tiempo; las estancias cortas favorecen rentar.",
      },
      {
        q: "Un pago hipotecario suele incluir principal, interés, impuestos y:",
        options: ["Propinas", "Seguro", "Comestibles", "Combustible"],
        answerIndex: 1,
        explanation: "PITI = principal, interés, impuestos y seguro.",
      },
      {
        q: "Crear capital (equity) significa:",
        options: ["Rentar más tiempo", "Ser dueño de una parte mayor de tu casa con el tiempo", "Pagar más renta", "Reducir tu ingreso"],
        answerIndex: 1,
        explanation: "Cada pago al principal aumenta tu parte de propiedad.",
      },
    ],
    planBlock: "Decisión de vivienda",
    resources: [
      { label: "CFPB — Ser dueño de una casa", url: "https://www.consumerfinance.gov/es/", note: "Fundamentos de hipotecas y herramienta para comparar tasas." },
      { label: "HUD — Asesoría de vivienda", url: "https://www.hud.gov/findacounselor", note: "Asesores de vivienda aprobados por HUD, gratis o de bajo costo.", local: true },
    ],
  },

  M17: {
    title: "Carrera y planeación de ingresos",
    blurb: "Proyecta tu ingreso futuro y evalúa el retorno de la educación.",
    objectives: [
      "Proyectar el ingreso a 1, 3 y 5 años.",
      "Conectar las decisiones de carrera con el potencial de ingreso.",
      "Evaluar el retorno de la educación y las habilidades.",
    ],
    concepts: [
      "Tu ingreso es tu mayor herramienta para crear riqueza. Proyectarlo hacia adelante (con aumentos) hace concretos los planes a largo plazo.",
      "La educación y las habilidades son inversiones: pesa su costo contra el mayor ingreso y las oportunidades que abren.",
      "Usa las matemáticas de valor futuro en tu ingreso igual que con el ahorro: pequeños aumentos anuales se componen en grandes diferencias.",
    ],
    reflectionPrompts: ["¿A qué carrera apuntas y qué te dice la proyección de ingresos sobre tus planes?"],
    aiTopic: "recomendar carreras según tu título y planear el crecimiento de tu ingreso",
    aiAsks: [
      "Con base en mi título/especialidad e intereses, recomienda 3–5 carreras específicas con el pago inicial típico, perspectiva de crecimiento y el siguiente paso para llegar.",
      "Proyecta mi ingreso con aumentos realistas y explica qué significa para mis metas.",
      "Sugiere habilidades o certificaciones que más elevarían mi potencial de ingreso.",
    ],
    knowledgeCheck: [
      {
        q: "Proyectar el ingreso futuro usa cuál concepto?",
        options: ["Solo valor presente", "Valor futuro (crecimiento en el tiempo)", "Patrimonio neto", "Puntaje de crédito"],
        answerIndex: 1,
        explanation: "El ingreso crece con el tiempo, así que usamos el valor futuro.",
      },
      {
        q: "Invertir en educación y habilidades se ve mejor como:",
        options: ["Siempre un desperdicio", "Una inversión que se pesa por costo vs. mayor ingreso", "Solo para los ricos", "Ingreso libre de impuestos"],
        answerIndex: 1,
        explanation: "Pesa el costo contra las mayores ganancias que puede abrir.",
      },
      {
        q: "Pequeños aumentos anuales durante muchos años:",
        options: ["Apenas importan", "Se componen en grandes diferencias", "Reducen tu ingreso", "Se gravan al 100%"],
        answerIndex: 1,
        explanation: "Los aumentos se componen igual que los rendimientos de inversión.",
      },
    ],
    planBlock: "Estados de ingreso a 1/3/5 años",
    resources: [
      { label: "BLS — Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", note: "Pago, crecimiento y educación de cientos de carreras." },
      { label: "O*NET OnLine", url: "https://www.onetonline.org", note: "Empareja tus intereses y habilidades con carreras." },
      { label: "CareerOneStop", url: "https://www.careeronestop.org/spanish/default.aspx", note: "Capacitación, salarios y recursos de empleo locales (Depto. de Trabajo de EE. UU.).", local: true },
      { label: "Fullerton College — Centro de Carreras", url: "https://careercenter.fullcoll.edu/", note: "Ayuda de carrera del campus: currículums, búsqueda de empleo y planeación." },
      { label: "Fullerton College — Centro de Transferencia", url: "https://transfer.fullcoll.edu/", note: "Ayuda para transferirte a una universidad de 4 años." },
    ],
  },

  M18: {
    title: "Emergencias financieras y resiliencia",
    blurb: "Detecta señales de alerta temprano y arma un plan de crisis.",
    objectives: [
      "Reconocer señales tempranas de problemas financieros.",
      "Armar un plan de crisis paso a paso.",
      "Saber dónde encontrar ayuda antes de que todo empeore.",
    ],
    concepts: [
      "Señales de alerta: más del 20% del salario neto va a deuda que no es hipoteca, pedir prestado para hacer pagos, o pagar solo los mínimos. Detectarlas temprano lo es todo.",
      "Un plan de crisis: recorta lo no esencial, prioriza vivienda y comida, contacta a los acreedores temprano para arreglar pagos, y usa tu fondo de emergencia, no deuda nueva.",
      "La ayuda existe: asesoría de crédito sin fines de lucro, recursos del campus y programas de dificultad de los acreedores. La bancarrota es el último recurso.",
    ],
    reflectionPrompts: ["Si tu ingreso bajara 30% el próximo mes, ¿cuáles serían las primeras tres cosas que harías?"],
    aiTopic: "prepararte y manejar una emergencia financiera",
    aiAsks: ["Ayúdame a armar un plan de crisis personal para una pérdida de empleo.", "Enumera recursos a los que podría acudir si no pudiera pagar mis cuentas."],
    knowledgeCheck: [
      {
        q: "Una señal temprana de problemas financieros es:",
        options: ["Pagar las cuentas por completo", "Pagar solo los mínimos y pedir prestado para cubrir préstamos", "Tener un fondo de emergencia", "Recibir un aumento"],
        answerIndex: 1,
        explanation: "Depender de los mínimos y de nueva deuda anticipa problemas.",
      },
      {
        q: "En una crisis financiera, deberías priorizar:",
        options: ["Suscripciones", "Vivienda y comida", "Tomar deuda nueva", "Vacaciones"],
        answerIndex: 1,
        explanation: "Cubre lo esencial primero: un techo y comida antes que nada.",
      },
      {
        q: "La bancarrota debería ser:",
        options: ["La primera opción", "El último recurso", "Evitada pidiendo más prestado", "Ilegal"],
        answerIndex: 1,
        explanation: "Explora asesoría y planes de dificultad antes de la bancarrota.",
      },
    ],
    planBlock: "Plan de contingencia",
    resources: [
      { label: "211 — Ayuda local (United Way)", url: "https://www.211.org/es", note: "Encuentra ayuda local con renta, comida, servicios y más.", local: true },
      { label: "NFCC — Asesoría de crédito", url: "https://www.nfcc.org", note: "Habla con un asesor sin fines de lucro antes de que empeore." },
    ],
  },

  M19: {
    title: "Independencia financiera y tu plan",
    blurb: "Mide tu patrimonio neto y compila tu Plan Financiero completo.",
    objectives: [
      "Calcular tu patrimonio neto (activos menos pasivos).",
      "Definir qué significa la independencia financiera para ti.",
      "Compilar los bloques de tu plan en un portafolio terminado.",
    ],
    concepts: [
      "Patrimonio neto = todo lo que posees (activos) menos todo lo que debes (pasivos). Es la mejor foto de tu posición financiera.",
      "La independencia financiera es cuando tus activos generan ingreso suficiente para cubrir tus necesidades. La trayectoria de tu patrimonio neto es el camino hacia allá.",
      "Tu Plan Financiero reúne tus metas, presupuesto, pasos de crédito y proyecciones en un documento que conservas de por vida. Compílalo en la página del Portafolio.",
    ],
    reflectionPrompts: ["¿Qué número de tu patrimonio neto más quieres cambiar en tres años, y cuál es tu primer paso?"],
    aiTopic: "interpretar tu patrimonio neto y finalizar tu plan financiero",
    aiAsks: ["Interpreta mi patrimonio neto dado que soy estudiante, y dime en qué enfocarme primero.", "Esboza un plan financiero de una página a partir de mis metas, presupuesto y patrimonio neto."],
    knowledgeCheck: [
      {
        q: "El patrimonio neto es:",
        options: ["El ingreso total del año", "Activos menos pasivos", "El dinero en la cuenta de cheques", "Tu puntaje de crédito"],
        answerIndex: 1,
        explanation: "Patrimonio neto = lo que posees menos lo que debes.",
      },
      {
        q: "Un patrimonio neto negativo para un estudiante con préstamos es:",
        options: ["Un desastre", "Normal: observa la trayectoria en el tiempo", "Imposible", "Ilegal"],
        answerIndex: 1,
        explanation: "Lo que importa es la dirección en que se mueve con el tiempo.",
      },
      {
        q: "La independencia financiera es cuando:",
        options: ["Tienes una tarjeta de crédito", "Tus activos generan ingreso suficiente para cubrir tus necesidades", "Ganas el salario mínimo", "Dejas de presupuestar"],
        answerIndex: 1,
        explanation: "La IF significa que tus activos pueden cubrir tus gastos de vida.",
      },
    ],
    planBlock: "Foto del patrimonio neto + Plan Financiero compilado",
    resources: [
      { label: "CFPB — Bienestar financiero", url: "https://www.consumerfinance.gov/es/", note: "Mide tu puntaje de bienestar financiero." },
      { label: "Investor.gov", url: "https://www.investor.gov", note: "Sigue construyendo riqueza hacia la independencia financiera." },
    ],
  },

  M20: {
    title: "Crea tu compañero de IA para el dinero",
    blurb: "Convierte todo lo que armaste en un coach de IA personal para el dinero, la carrera y la vida.",
    objectives: [
      "Exportar tu plan y usarlo como conocimiento de una IA.",
      "Crear un GPT personalizado, un Gem de Gemini o un Proyecto de Claude con instrucciones personalizadas.",
      "Usar la IA de forma segura, sin compartir información personal sensible.",
    ],
    aiTopic: "usar tu plan terminado con un compañero de IA personal",
    planBlock: "Configuración del compañero de IA",
  },
};
