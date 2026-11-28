import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

import { storage } from "@/src/utils/storage";

export type Lang = "es" | "en";
const LANG_KEY = "msc.lang";

const dict = {
  // conexión con la API nueva (26-sep-2026)
  emailPlaceholder: { es: "tu@correo.com", en: "you@email.com" },
  emailTaken: { es: "Ya existe una cuenta con ese correo", en: "An account with that email already exists" },
  passwordTooShort: { es: "La contraseña debe tener al menos 8 caracteres", en: "Password must be at least 8 characters" },
  longPressHint: { es: "mantén pulsado para añadir", en: "long press to add" },
  pushNote: { es: "Los recordatorios llegan en la app instalada desde las tiendas.", en: "Reminders arrive in the app installed from the stores." },
  pushAsk: { es: "Activa las notificaciones para recibir tus recordatorios de oración.", en: "Turn on notifications to receive your prayer reminders." },
  pushEnable: { es: "Activar notificaciones", en: "Turn on notifications" },
  pushDenied: { es: "Las notificaciones están desactivadas en los ajustes del teléfono.", en: "Notifications are turned off in your phone settings." },
  pushOpenSettings: { es: "Abrir ajustes", en: "Open settings" },
  pushCommunity: { es: "Avisos de la comunidad", en: "Community notices" },
  genericError: { es: "Algo ha fallado. Inténtalo de nuevo.", en: "Something went wrong. Please try again." },
  networkError: { es: "Sin conexión. Inténtalo de nuevo cuando vuelvas a tener red.", en: "No connection. Try again when you're back online." },
  pushCommunityHint: { es: "Causa del mes y avisos del equipo", en: "Cause of the month and team notices" },
  information: { es: "Información", en: "Information" },
  meditation: { es: "Meditación", en: "Meditation" },
  history: { es: "Historia", en: "History" },
  patronages: { es: "Advocaciones", en: "Patronages" },
  iconography: { es: "Iconografía", en: "Iconography" },
  prayerLabel: { es: "Oración", en: "Prayer" },
  amenComplete: { es: "Amén · Completar", en: "Amen · Complete" },
  candlesLabel: { es: "velas", en: "candles" },
  votesLabel: { es: "votos", en: "votes" },
  audioPlay: { es: "Reproducir", en: "Play" },
  audioPause: { es: "Pausar", en: "Pause" },
  audioBack15: { es: "Retroceder 15 segundos", en: "Back 15 seconds" },
  audioForward15: { es: "Avanzar 15 segundos", en: "Forward 15 seconds" },
  audioProgress: { es: "Progreso del audio", en: "Audio progress" },
  audioError: { es: "No se pudo cargar el audio.", en: "The audio could not be loaded." },
  miniPlayerOpen: { es: "Volver al audio", en: "Back to the audio" },
  miniPlayerPlaying: { es: "Sonando", en: "Playing" },
  miniPlayerPaused: { es: "En pausa", en: "Paused" },
  miniPlayerClose: { es: "Cerrar el audio", en: "Close the audio" },
  privateIntentions: { es: "Mis intenciones privadas", en: "My private intentions" },
  privateIntentionsShort: { es: "Por quién rezo · solo tú las ves", en: "Who I pray for · only you see them" },
  privateIntentionsNote: {
    es: "Solo tú puedes verlas. Se guardan cifradas y nunca se publican ni se comparten.",
    en: "Only you can see them. They are stored encrypted and never published or shared.",
  },
  privateIntentionPlaceholder: { es: "Por quién o por qué rezo hoy…", en: "Who or what I pray for today…" },
  addIntention: { es: "Guardar intención", en: "Save intention" },
  noPrivateIntentions: { es: "Aún no has guardado ninguna intención.", en: "You haven't saved any intentions yet." },
  delete: { es: "Borrar", en: "Delete" },
  candleWall: { es: "Muro de velas", en: "Candle wall" },
  candlesLitToday: { es: "{n} velas encendidas hoy", en: "{n} candles lit today" },
  candleWallLead: {
    es: "No rezas solo: estas velas arden ahora por las intenciones de la comunidad.",
    en: "You don't pray alone: these candles are burning now for the community's intentions.",
  },
  wallToday: { es: "hoy", en: "today" },
  wallLitNow: { es: "encendidas ahora", en: "lit now" },
  wallThisWeek: { es: "esta semana", en: "this week" },
  candleWallEmpty: { es: "Aún no hay velas encendidas. Enciende la primera.", en: "No candles lit yet. Light the first one." },
  wallMore: { es: "y {n} velas más", en: "and {n} more candles" },
  shareCandle: { es: "Compartir mi vela", en: "Share my candle" },
  shareTitle: { es: "Reza acompañado", en: "Pray together" },
  shareSub: {
    es: "Invita a tu familia a rezar contigo por WhatsApp o en tus estados.",
    en: "Invite your family to pray with you on WhatsApp or in your stories.",
  },
  shareLitFor: { es: "He encendido una vela a", en: "I lit a candle to" },
  sharePrayWithMe: { es: "Enciende una vela conmigo", en: "Light a candle with me" },
  shareIncludeIntention: { es: "Incluir mi intención", en: "Include my intention" },
  shareIncludeIntentionHint: { es: "Quien reciba la imagen podrá leerla.", en: "Anyone who receives the image will be able to read it." },
  shareNow: { es: "Compartir", en: "Share" },
  shareDialogTitle: { es: "Compartir mi vela", en: "Share my candle" },
  shareUnavailable: { es: "Este dispositivo no permite compartir.", en: "This device cannot share." },
  tooFast: { es: "Espera un momento antes de volver a enviar", en: "Please wait a moment before sending again" },
  // generic
  appName: { es: "Mi Sagrado Corazón", en: "My Sacred Heart" },
  tagline: { es: "La comunidad de fe que enciende el mundo", en: "The community of faith that lights the world" },
  continue: { es: "Continuar", en: "Continue" },
  save: { es: "Guardar", en: "Save" },
  cancel: { es: "Cancelar", en: "Cancel" },
  retry: { es: "Reintentar", en: "Retry" },
  loading: { es: "Cargando…", en: "Loading…" },
  back: { es: "Volver", en: "Back" },
  send: { es: "Enviar", en: "Send" },
  close: { es: "Cerrar", en: "Close" },
  // auth
  welcome: { es: "Bienvenido", en: "Welcome" },
  signIn: { es: "Iniciar sesión", en: "Sign in" },
  signUp: { es: "Crear cuenta", en: "Create account" },
  email: { es: "Correo electrónico", en: "Email" },
  password: { es: "Contraseña", en: "Password" },
  name: { es: "Nombre", en: "Name" },
  continueGoogle: { es: "Continuar con Google", en: "Continue with Google" },
  orDivider: { es: "o", en: "or" },
  socialError: { es: "No pudimos iniciar sesión. Inténtalo de nuevo.", en: "We couldn't sign you in. Please try again." },
  socialLinkBlocked: {
    es: "Ya tienes una cuenta con ese correo. Entra con tu contraseña.",
    en: "You already have an account with that email. Sign in with your password.",
  },
  noAccount: { es: "¿No tienes cuenta? Regístrate", en: "No account? Sign up" },
  haveAccount: { es: "¿Ya tienes cuenta? Inicia sesión", en: "Already have an account? Sign in" },
  logout: { es: "Cerrar sesión", en: "Log out" },
  authError: { es: "No pudimos verificar tus datos.", en: "We could not verify your details." },
  // recuperar contraseña (US-24)
  forgotPassword: { es: "¿Olvidaste tu contraseña?", en: "Forgot your password?" },
  resetTitle: { es: "Cambiar la contraseña", en: "Change your password" },
  resetIntro: { es: "Escribe tu correo y te enviaremos un código de 6 dígitos.", en: "Enter your email and we will send you a 6-digit code." },
  sendCode: { es: "Enviar código", en: "Send code" },
  codeSentHint: {
    es: "Si hay una cuenta con ese correo, te llegará un código en unos minutos. Caduca en 10 minutos.",
    en: "If there is an account with that email, a code will arrive in a few minutes. It expires in 10 minutes.",
  },
  codeLabel: { es: "Código", en: "Code" },
  newPassword: { es: "Nueva contraseña", en: "New password" },
  changePassword: { es: "Cambiar contraseña", en: "Change password" },
  resendCode: { es: "Pedir otro código", en: "Get another code" },
  invalidCode: { es: "El código no es correcto.", en: "The code is not correct." },
  codeExpired: { es: "El código ha caducado. Pide otro.", en: "The code has expired. Get another one." },
  tooManyAttempts: { es: "Demasiados intentos. Pide otro código.", en: "Too many attempts. Get another code." },
  passwordChanged: { es: "Contraseña cambiada. Ya puedes entrar.", en: "Password changed. You can sign in now." },
  backToLogin: { es: "Volver a entrar", en: "Back to sign in" },
  // onboarding
  chooseSaint: { es: "Elige tu santo patrón", en: "Choose your patron saint" },
  chooseSaintSub: { es: "Toda tu experiencia girará en torno a él", en: "Your whole experience will center on them" },
  secondarySaints: { es: "Santos secundarios (opcional)", en: "Secondary saints (optional)" },
  prayerTimes: { es: "Horarios de oración", en: "Prayer times" },
  morning: { es: "Mañana", en: "Morning" },
  angelus: { es: "Ángelus", en: "Angelus" },
  night: { es: "Noche", en: "Night" },
  language: { es: "Idioma", en: "Language" },
  finish: { es: "Entrar a mi altar", en: "Enter my altar" },
  // tabs
  tabAltar: { es: "Altar", en: "Altar" },
  tabMuro: { es: "Muro", en: "Wall" },
  tabMisa: { es: "Misa", en: "Mass" },
  tabCausas: { es: "Causas", en: "Causes" },
  // altar
  greetingMorning: { es: "Buenos días", en: "Good morning" },
  greetingAfternoon: { es: "Buenas tardes", en: "Good afternoon" },
  greetingEvening: { es: "Buenas noches", en: "Good evening" },
  streakDays: { es: "días de constancia", en: "day streak" },
  lightCandle: { es: "Encender una vela", en: "Light a candle" },
  myCandles: { es: "Mis velas encendidas", en: "My lit candles" },
  gospelToday: { es: "Evangelio de hoy", en: "Today's Gospel" },
  // compartir el evangelio (US-25)
  shareGospel: { es: "Compartir el evangelio", en: "Share the Gospel" },
  shareGospelAppLine: { es: "Evangelio de hoy en Mi Sagrado Corazón", en: "Today's Gospel on Mi Sagrado Corazón" },
  shareError: { es: "No se pudo compartir.", en: "Could not share." },
  saintOfDay: { es: "Santo del día", en: "Saint of the day" },
  morningPrayer: { es: "Oración de la mañana", en: "Morning prayer" },
  nightPrayer: { es: "Oración de la noche", en: "Night prayer" },
  // tiempo litúrgico (US-10)
  season_advent: { es: "Tiempo de Adviento", en: "Advent" },
  season_christmas: { es: "Tiempo de Navidad", en: "Christmas Time" },
  season_lent: { es: "Cuaresma", en: "Lent" },
  season_easter: { es: "Tiempo de Pascua", en: "Easter Time" },
  season_ordinary: { es: "Tiempo ordinario", en: "Ordinary Time" },
  prayerUnavailable: { es: "La oración de hoy aún no está disponible.", en: "Today's prayer is not available yet." },
  noCandles: { es: "Aún no has encendido ninguna vela", en: "You haven't lit any candles yet" },
  selectPatronFirst: { es: "Selecciona tu santo patrón", en: "Select your patron saint" },
  // candle
  lightCandleTitle: { es: "Encender una vela", en: "Light a candle" },
  forWhichSaint: { es: "¿A qué santo?", en: "To which saint?" },
  yourIntention: { es: "Tu intención", en: "Your intention" },
  intentionPlaceholder: { es: "Por quién o por qué enciendes esta vela…", en: "Who or what you light this candle for…" },
  candleType: { es: "Tipo de vela", en: "Candle type" },
  candleBasic: { es: "Vela básica", en: "Basic candle" },
  candleSolemn: { es: "Vela solemne", en: "Solemn candle" },
  candlePermanent: { es: "Vela permanente", en: "Permanent candle" },
  candleBasicDesc: { es: "Encendida 24 horas por tu intención", en: "Lit for 24 hours for your intention" },
  candleSolemnDesc: { es: "Llama solemne, encendida 3 días", en: "Solemn flame, lit for 3 days" },
  candlePermanentDesc: { es: "Encendida toda una semana", en: "Lit for a whole week" },
  lightNow: { es: "Encender vela", en: "Light candle" },
  candleLit: { es: "Tu vela está encendida", en: "Your candle is lit" },
  candleLitSub: { es: "Tu intención se eleva ahora en el altar", en: "Your intention now rises on the altar" },
  // La vela en pantalla (US-36). Sin causas, donativos ni el 20 % (Apple 3.2.2.iv).
  vigilOpen: { es: "Dejarla en pantalla", en: "Keep it on screen" },
  vigilChooseTimer: { es: "¿Cuánto tiempo dejas la pantalla encendida?", en: "How long should the screen stay on?" },
  vigilTimer30: { es: "30 min", en: "30 min" },
  vigilTimer60: { es: "1 hora", en: "1 hour" },
  vigilTimer480: { es: "Toda la noche", en: "All night" },
  vigilStart: { es: "Comenzar", en: "Begin" },
  vigilLeft: { es: "Quedan: {time}", en: "Time left: {time}" },
  vigilDay: { es: "día", en: "day" },
  vigilDays: { es: "días", en: "days" },
  vigilHour: { es: "hora", en: "hour" },
  vigilHours: { es: "horas", en: "hours" },
  vigilMinute: { es: "minuto", en: "minute" },
  vigilMinutes: { es: "minutos", en: "minutes" },
  vigilAnd: { es: "y", en: "and" },
  vigilShowIntention: { es: "Ver intención", en: "Show intention" },
  vigilHideIntention: { es: "Ocultar intención", en: "Hide intention" },
  vigilShowControls: { es: "Mostrar los controles", en: "Show controls" },
  vigilConsumed: { es: "Tu vela se ha consumido", en: "Your candle has burned out" },
  vigilConsumedSub: { es: "Gracias por acompañarla en oración", en: "Thank you for keeping it company in prayer" },
  vigilTimerDone: { es: "La pantalla ya puede apagarse", en: "The screen may now turn off" },
  vigilNoWakeLock: {
    es: "Tu navegador puede apagar la pantalla: súbele el tiempo de bloqueo en Ajustes",
    en: "Your browser may turn off the screen: increase the auto-lock time in Settings",
  },
  vigilNotFound: { es: "Esta vela ya no está encendida", en: "This candle is no longer lit" },
  simulatedPayment: { es: "Pago simulado en esta versión de prueba", en: "Simulated payment in this preview" },
  voiceAi: { es: "Voz generada con IA", en: "AI-generated voice" },
  voiceBy: { es: "Voz de", en: "Voice:" },
  installTitle: { es: "Llévala en tu pantalla de inicio", en: "Keep it on your home screen" },
  installApp: { es: "Instalar la app", en: "Install the app" },
  installIos: { es: "En Safari, toca Compartir y después «Añadir a pantalla de inicio».", en: "In Safari, tap Share and then “Add to Home Screen”." },
  candleFree: { es: "Gratis", en: "Free" },
  candleFreeBeta: { es: "Gratis durante la beta", en: "Free during the beta" },
  transparencyBeta: { es: "Beta abierta", en: "Open beta" },
  transparencyBetaNote: {
    es: "Durante la beta las velas son gratis y todavía no hay recaudación. El 20% empezará con la primera vela de pago.",
    en: "During the beta candles are free, so nothing has been raised yet. The 20% starts with the first paid candle.",
  },
  impactNote: { es: "El 20% de la facturación mensual se destina a la causa del mes", en: "20% of monthly revenue goes to the cause of the month" },
  forDeceased: { es: "Enciendo esta vela por un difunto", en: "I light this candle for a deceased soul" },
  intentionRequired: { es: "Escribe una intención", en: "Write an intention" },
  // muro
  wallTitle: { es: "Muro de intenciones", en: "Prayer wall" },
  prayForYou: { es: "Rezo por ti", en: "I pray for you" },
  prayed: { es: "Rezaste", en: "You prayed" },
  shareIntention: { es: "Compartir una intención", en: "Share an intention" },
  publish: { es: "Publicar", en: "Publish" },
  catAll: { es: "Todas", en: "All" },
  catSalud: { es: "Salud", en: "Health" },
  catFamilia: { es: "Familia", en: "Family" },
  catTrabajo: { es: "Trabajo", en: "Work" },
  catDifuntos: { es: "Difuntos", en: "Deceased" },
  catAgradecimiento: { es: "Gracias", en: "Thanks" },
  wallEmpty: { es: "Sé el primero en compartir una intención hoy.", en: "Be the first to share an intention today." },
  intentionSent: { es: "Intención publicada", en: "Intention published" },
  intentionFlagged: { es: "Tu intención será revisada antes de publicarse.", en: "Your intention will be reviewed before publishing." },
  peoplePraying: { es: "personas rezan", en: "people praying" },
  // misa
  massTitle: { es: "Misa en vivo", en: "Live Mass" },
  nextMass: { es: "Próxima misa", en: "Next Mass" },
  liveNow: { es: "EN VIVO AHORA", en: "LIVE NOW" },
  watchLive: { es: "Ver en vivo", en: "Watch live" },
  noMassScheduled: { es: "Aún no hay próxima misa programada", en: "No upcoming Mass scheduled yet" },
  massRecording: { es: "Grabación de la última misa", en: "Recording of the last Mass" },
  watchRecording: { es: "Ver grabación", en: "Watch recording" },
  communityChat: { es: "Chat de la comunidad", en: "Community chat" },
  chatPlaceholder: { es: "Escribe un mensaje o una jaculatoria…", en: "Write a message or a short prayer…" },
  candlesThisWeek: { es: "velas elevadas esta semana", en: "candles raised this week" },
  days: { es: "días", en: "days" },
  hours: { es: "h", en: "h" },
  minutes: { es: "min", en: "min" },
  seconds: { es: "seg", en: "sec" },
  chatLoginNote: { es: "Únete a la conversación", en: "Join the conversation" },
  // causas
  causesTitle: { es: "Causa del mes", en: "Cause of the month" },
  causesSub: { es: "La comunidad decide a dónde va el 20%", en: "The community decides where the 20% goes" },
  vote: { es: "Votar", en: "Vote" },
  voted: { es: "Votado", en: "Voted" },
  votingClosed: { es: "Votación cerrada", en: "Voting closed" },
  budget: { es: "Presupuesto", en: "Budget" },
  responsible: { es: "Responsable", en: "In charge" },
  // ficha de la causa
  seeCause: { es: "Ver ficha completa", en: "See full details" },
  aboutCause: { es: "La causa", en: "The cause" },
  fundsUse: { es: "Qué se hará con el dinero", en: "What the money will do" },
  budgetBreakdown: { es: "Presupuesto desglosado", en: "Budget breakdown" },
  budgetTotal: { es: "Total", en: "Total" },
  timelineLabel: { es: "Plazo", en: "Timeline" },
  progressUpdates: { es: "Avances", en: "Progress" },
  causeNotFound: { es: "Esta causa no está disponible.", en: "This cause is not available." },
  location: { es: "Ubicación", en: "Location" },
  timeline: { es: "Plazo", en: "Timeline" },
  totalVotes: { es: "votos totales", en: "total votes" },
  alreadyVoted: { es: "Ya has votado este mes", en: "You already voted this month" },
  voteRegistered: { es: "Tu voto ha sido registrado", en: "Your vote has been registered" },
  transparency: { es: "Panel de transparencia", en: "Transparency panel" },
  totalImpact: { es: "Total transferido a causas", en: "Total transferred to causes" },
  fundedCauses: { es: "Causas financiadas", en: "Funded causes" },
  transferred: { es: "Transferido", en: "Transferred" },
  viewDetails: { es: "Ver detalles", en: "View details" },
  // profile / settings
  profile: { es: "Perfil", en: "Profile" },
  settings: { es: "Ajustes", en: "Settings" },
  myPatron: { es: "Mi santo patrón", en: "My patron saint" },
  candleHistory: { es: "Historial de velas", en: "Candle history" },
  voteHistory: { es: "Historial de votos", en: "Vote history" },
  notifications: { es: "Notificaciones", en: "Notifications" },
  privacy: { es: "Política de privacidad", en: "Privacy policy" },
  terms: { es: "Términos de la beta", en: "Beta terms" },
  support: { es: "Soporte", en: "Support" },
  // sin conexión
  offline: {
    es: "Sin conexión. Verás lo último que cargaste; se actualizará al volver.",
    en: "You're offline. You'll see what was last loaded; it will refresh when you're back.",
  },
  // pantalla de error (fuera del proveedor de i18n)
  errorTitle: { es: "Algo ha fallado", en: "Something went wrong" },
  errorMessage: { es: "Vuelve a abrir la app para continuar.", en: "Please reload the app to continue." },
  errorReload: { es: "Volver a abrir", en: "Reload app" },
  errorShowDetails: { es: "Ver detalles", en: "Show details" },
  errorHideDetails: { es: "Ocultar detalles", en: "Hide details" },
  // aviso de vela permanente apagada (opt-in, Apple 4.5.4)
  notifyCandleExpiry: { es: "Mi vela permanente se apaga", en: "My permanent candle goes out" },
  notifyCandleExpiryHint: { es: "Te avisamos para que puedas volver a encenderla", en: "We let you know so you can light it again" },
  // analítica de uso con consentimiento (ADR-011)
  analyticsConsent: { es: "Ayúdanos a mejorar la app", en: "Help us improve the app" },
  analyticsConsentHint: {
    es: "Compartir estadísticas de uso: qué pantallas se abren y qué funciones se usan. Nunca tus intenciones, mensajes, nombre ni email. Puedes cambiarlo en Ajustes.",
    en: "Share usage statistics: which screens are opened and which features are used. Never your intentions, messages, name or email. You can change this in Settings.",
  },
  newsConsent: { es: "Quiero recibir novedades y ayudar a mejorar la app", en: "I want to get news and help improve the app" },
  newsConsentHint: {
    es: "Te escribiremos de vez en cuando a tu correo con novedades y para pedirte tu opinión. Puedes darte de baja en Ajustes.",
    en: "We'll email you now and then with news and to ask for your opinion. You can unsubscribe in Settings.",
  },
  privacySection: { es: "Privacidad", en: "Privacy" },
  // consentimiento explícito para los datos de creencias (RGPD art. 9.2.a). Si cambia el texto,
  // se sube BELIEF_CONSENT_VERSION en packages/shared/src/domain.ts.
  beliefConsentTitle: { es: "Tus datos de fe", en: "Your faith data" },
  beliefConsentText: {
    es: "Para acompañarte, la app guarda datos que muestran tu fe: tu santo patrón, las velas que enciendes, tus intenciones, por quién rezas, las oraciones que completas, las misas a las que asistes y lo que escribes en su chat. La ley los protege de forma especial (art. 9 del RGPD). Solo los usamos para que la app funcione: nunca para publicidad y nunca los vendemos.",
    en: "To accompany you, the app stores data that shows your faith: your patron saint, the candles you light, your intentions, who you pray for, the prayers you complete, the Masses you attend and what you write in their chat. The law gives this data special protection (GDPR art. 9). We only use it to make the app work: never for advertising, and we never sell it.",
  },
  beliefConsentCheck: {
    es: "Doy mi consentimiento explícito para que Mi Sagrado Corazón trate estos datos.",
    en: "I give my explicit consent for Mi Sagrado Corazón to process this data.",
  },
  beliefConsentWithdrawNote: {
    es: "Puedes retirarlo cuando quieras en Ajustes. Entonces se borran esos datos.",
    en: "You can withdraw it at any time in Settings. That data is then deleted.",
  },
  beliefConsentRequired: {
    es: "Para usar la app necesitamos tu consentimiento para los datos de fe.",
    en: "To use the app we need your consent for your faith data.",
  },
  beliefConsentGiven: { es: "Consentimiento dado", en: "Consent given" },
  withdrawConsent: { es: "Retirar el consentimiento de datos de fe", en: "Withdraw consent for faith data" },
  withdrawConsentLead: {
    es: "Si lo retiras, la app deja de guardar datos de tu fe y borra los que tiene.",
    en: "If you withdraw it, the app stops storing data about your faith and deletes what it has.",
  },
  withdrawConsentGone: { es: "Se borra", en: "Deleted" },
  withdrawConsentGoneList: {
    es: "Tu santo patrón y tus santos secundarios, las velas que encendiste, tus intenciones privadas y las que publicaste en el muro, los «Rezo por ti» que diste, tu historial de oración, tu asistencia a misa y tus mensajes del chat.",
    en: 'Your patron and secondary saints, the candles you lit, your private intentions and the ones you posted on the wall, the "I pray for you" you gave, your prayer history, your Mass attendance and your chat messages.',
  },
  withdrawConsentKept: { es: "Se conserva", en: "Kept" },
  withdrawConsentKeptList: {
    es: "Tu cuenta, para que puedas volver cuando quieras. Para usar el altar tendrás que dar de nuevo el consentimiento.",
    en: "Your account, so you can come back whenever you like. To use the altar you will need to give your consent again.",
  },
  withdrawConsentConfirmWord: { es: "RETIRAR", en: "WITHDRAW" },
  withdrawConsentButton: { es: "Retirar y borrar mis datos de fe", en: "Withdraw and delete my faith data" },
  withdrawConsentDone: { es: "Consentimiento retirado. Hemos borrado tus datos de fe.", en: "Consent withdrawn. We have deleted your faith data." },
  legalIntro: { es: "Antes de crear tu cuenta, lee:", en: "Before creating your account, read:" },
  // borrado de cuenta (SDD-02, transversal)
  account: { es: "Cuenta", en: "Account" },
  deleteAccount: { es: "Borrar mi cuenta", en: "Delete my account" },
  deleteAccountLead: { es: "Esta acción no se puede deshacer.", en: "This cannot be undone." },
  deleteAccountGone: { es: "Se borra para siempre", en: "Deleted forever" },
  deleteAccountGoneList: {
    es: "Tu perfil y tu email, tus intenciones privadas y públicas, tus mensajes del chat de misa, tu historial de oración y los avisos de este dispositivo.",
    en: "Your profile and email, your private and public intentions, your Mass chat messages, your prayer history and this device's notifications.",
  },
  deleteAccountKept: { es: "Se conserva sin tu nombre", en: "Kept without your name" },
  deleteAccountKeptList: {
    es: "Las velas que encendiste, sin el texto de tu intención, y tus votos, solo como números. Nadie podrá saber que eran tuyos.",
    en: "The candles you lit, without your intention text, and your votes, only as numbers. No one will be able to tell they were yours.",
  },
  deleteAccountConfirmWord: { es: "BORRAR", en: "DELETE" },
  deleteAccountTypeToConfirm: { es: "Para confirmar, escribe {word}", en: "To confirm, type {word}" },
  deleteAccountButton: { es: "Borrar mi cuenta para siempre", en: "Delete my account forever" },
  deleteAccountDone: { es: "Tu cuenta se ha borrado. Que Dios te bendiga.", en: "Your account has been deleted. God bless you." },
  deleteAccountLastAdmin: {
    es: "Eres el último superadmin: nombra a otro antes de borrar tu cuenta.",
    en: "You are the last superadmin: appoint another one before deleting your account.",
  },
  // admin
};

export type Key = keyof typeof dict;

type I18nCtx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; loc: (obj: any) => string };
const Ctx = createContext<I18nCtx | null>(null);

// Último idioma activo, para lo que se pinta fuera del proveedor (la pantalla de error).
let activeLang: Lang = "es";
export function translate(k: Key, lang: Lang = activeLang): string {
  return dict[k]?.[lang] ?? dict[k]?.es ?? String(k);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");
  useEffect(() => {
    activeLang = lang;
  }, [lang]);

  useEffect(() => {
    storage.getItem<Lang>(LANG_KEY, "es").then((v) => v && setLangState(v));
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    storage.setItem(LANG_KEY, l);
  }, []);

  const t = useCallback((k: Key) => dict[k]?.[lang] ?? dict[k]?.es ?? String(k), [lang]);
  const loc = useCallback(
    (obj: any) => {
      if (!obj) return "";
      if (typeof obj === "string") return obj;
      return obj[lang] || obj.es || obj.en || "";
    },
    [lang],
  );

  return <Ctx.Provider value={{ lang, setLang, t, loc }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
