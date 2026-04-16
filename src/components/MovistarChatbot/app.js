import dayjs from "dayjs";

const chatEl = document.getElementById('chat');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('send');
const quickBtns = document.querySelectorAll('.quick');
const quickActionRow = document.getElementById('quick-actions');
const attachInput = document.getElementById('attach');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');
const statusEl = document.getElementById('status');
const modal = document.getElementById('modal');
const ticketSummaryEl = document.getElementById('ticket-summary');
const createTicketBtn = document.getElementById('create-ticket');
const editChatBtn = document.getElementById('edit-chat');
const minimizeBtn = document.getElementById('minimize');

const STORAGE_KEY = 'movistar_assistant_v1';

let state = {
  history: [],
  sessionMeta: {
    startAt: new Date().toISOString(),
    device: detectDevice(),
    os: detectOS(),
    clientId: getClientId(),
    network: simulateNetworkState()
  },
  currentFlow: null,
  progress: 0,
  ticketCounter: loadCounter()
};

// Start experience immediately
appendBotMessage("Hola, soy tu asistente de soporte. ¿En qué puedo ayudarte hoy? Puedes usar las sugerencias rápidas o escribir tu consulta.");

renderStatus();
renderHistory();

/* Event bindings */
sendBtn.addEventListener('click', onSend);
inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') onSend(); });
quickBtns.forEach(b => b.addEventListener('click', e => handleQuick(e.target.dataset.q)));
attachInput.addEventListener('change', handleAttachment);
createTicketBtn.addEventListener('click', createTicket);
editChatBtn.addEventListener('click', closeModal);
minimizeBtn.addEventListener('click', toggleMinimize);

/* Functions */

function onSend(){
  const text = inputEl.value.trim();
  if (!text) return;
  appendUserMessage(text);
  inputEl.value = '';
  runAssistant(text);
}

function appendUserMessage(text, meta){
  const msg = {who:'user', text, time: dayjs().format('HH:mm'), meta};
  pushHistory(msg);
  renderMessage(msg);
}

function appendBotMessage(text, extra){
  const msg = {who:'bot', text, time: dayjs().format('HH:mm'), ...extra};
  pushHistory(msg);
  renderMessage(msg);
}

function renderMessage(msg){
  const el = document.createElement('div');
  el.className = 'msg ' + (msg.who === 'bot' ? 'bot' : 'user');
  el.innerHTML = `<div class="text">${escapeHtml(msg.text)}</div><span class="meta">${msg.time}</span>`;
  if (msg.buttons) {
    const wrap = document.createElement('div'); wrap.className = 'quick-btns';
    msg.buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.className = 'quick-btn';
      btn.textContent = b.label;
      btn.addEventListener('click', () => b.onClick());
      wrap.appendChild(btn);
    });
    el.appendChild(wrap);
  }
  if (msg.attach) {
    const att = document.createElement('div');
    att.style.marginTop = '8px';
    att.innerHTML = renderAttachmentPreview(msg.attach);
    el.appendChild(att);
  }
  chatEl.appendChild(el);
  // keep last visible; chat area is scrollable
  chatEl.scrollTop = chatEl.scrollHeight;
}

function renderAttachmentPreview(att){
  if (att.type.startsWith('image')) {
    return `<img src="${att.url}" style="max-width:220px;border-radius:8px;display:block" alt="${escapeHtml(att.name)}"><div class="meta">${escapeHtml(att.name)}</div>`;
  } else {
    return `<div style="padding:8px;border-radius:8px;background:#fafafa;border:1px solid #eee">${escapeHtml(att.name)}</div>`;
  }
}

function runAssistant(userText){
  // Basic intent detection
  const t = userText.toLowerCase();
  if (/factur|pago|recibo/.test(t)) return handleFlow('facturacion');
  if (/cobert|zona|señal|seÑal|cobertura/.test(t)) return handleFlow('cobertura');
  if (/router|wifi|wi-?fi|internet|latenc|ping/.test(t)) return handleFlow('internet');
  if (/tv|televisi|decodificador/.test(t)) return handleFlow('tv');
  if (/movil|móvil|sim|datos|llamad/.test(t)) return handleFlow('movil');
  // fallback: ask clarifying
  appendBotMessage("Gracias. Para entender mejor, ¿es un problema de Internet, Móvil, TV, Router o Facturación?", {
    buttons: [
      {label:'Internet', onClick:()=>handleFlow('internet')},
      {label:'Móvil', onClick:()=>handleFlow('movil')},
      {label:'TV', onClick:()=>handleFlow('tv')},
      {label:'Facturación', onClick:()=>handleFlow('facturacion')}
    ]
  });
}

/* Flows - guided steps with stateful progression */
function handleFlow(flow){
  state.currentFlow = flow;
  state.progress = 0;
  updateProgress();

  if (flow === 'internet'){
    appendBotMessage("Entiendo: problema con Internet. ¿Tienes conexión por WiFi o por datos móviles?", {
      buttons: [
        {label:'WiFi', onClick:()=>internetStep({network:'wifi'})},
        {label:'Datos móviles', onClick:()=>internetStep({network:'mobile'})},
        {label:'No lo sé', onClick:()=>internetStep({network:'unknown'})}
      ]
    });
  } else if (flow === 'movil'){
    appendBotMessage("¿El problema es con llamadas, datos o SMS?", {
      buttons: [
        {label:'Llamadas', onClick:()=>genericStep('movil','llamadas')},
        {label:'Datos', onClick:()=>genericStep('movil','datos')},
        {label:'SMS', onClick:()=>genericStep('movil','sms')}
      ]
    });
  } else if (flow === 'tv'){
    appendBotMessage("¿Tu TV tiene imagen, sonido o ambos fallan?", {
      buttons: [
        {label:'Imagen', onClick:()=>genericStep('tv','imagen')},
        {label:'Sonido', onClick:()=>genericStep('tv','sonido')},
        {label:'No enciende', onClick:()=>genericStep('tv','no_enciende')}
      ]
    });
  } else if (flow === 'facturacion'){
    appendBotMessage("Para facturación: ¿quieres ver una factura, informar un cobro o consultar pagos?", {
      buttons: [
        {label:'Ver factura', onClick:()=>genericStep('facturacion','ver_factura')},
        {label:'Reclamar cobro', onClick:()=>genericStep('facturacion','reclamar')},
        {label:'Pago', onClick:()=>genericStep('facturacion','pago')}
      ]
    });
  }
}

function internetStep(data){
  // increment progress
  stepAdvance();

  const knownSignal = (state.sessionMeta.network === 'wifi' || state.sessionMeta.network === 'mobile') ? state.sessionMeta.network : null;
  // Ask basic checks
  appendBotMessage(`Bien. Vamos a comprobar pasos básicos. Indica si ya probaste reiniciar el router/dispositivo.`, {
    buttons: [
      {label:'Lo he reiniciado', onClick:()=>internetCheck(true,data)},
      {label:'No lo he reiniciado', onClick:()=>internetCheck(false,data)},
      {label:'No aplica', onClick:()=>internetCheck(false,data)}
    ]
  });
}

function internetCheck(restarted, data){
  stepAdvance();
  if (!restarted){
    appendBotMessage("Te recomiendo reiniciar tu router/dispositivo ahora: apaga 30s y vuelve a encender. ¿Se solucionó el problema?", {
      buttons: [
        {label:'Sí, solucionado', onClick:()=>resolveSuccess()},
        {label:'No', onClick:()=>escalatePrompt()}
      ]
    });
  } else {
    // check network state simulated
    const net = state.sessionMeta.network;
    appendBotMessage(`He detectado (simulado): red=${net}, latencia≈${state.sessionMeta.latency}ms. ¿Ves pérdida total de conexión o intermitente?`, {
      buttons: [
        {label:'Sin servicio', onClick:()=>escalatePrompt('high')},
        {label:'Intermitente', onClick:()=>escalatePrompt('medium')},
        {label:'Leve', onClick:()=>resolveSuccess()}
      ]
    });
  }
}

function genericStep(flow, subtype){
  stepAdvance();
  // Provide simple guidance then offer escalate
  appendBotMessage(`Entiendo: ${labelFor(flow,subtype)}. Te guiaré con comprobaciones básicas. ¿Deseas seguir?`, {
    buttons: [
      {label:'Sí, guiarme', onClick:()=>followBasic(flow,subtype)},
      {label:'Crear ticket', onClick:()=>escalatePrompt('medium')}
    ]
  });
}

function followBasic(flow, subtype){
  stepAdvance();
  appendBotMessage("Sigue estas comprobaciones: 1) Reinicia el dispositivo 2) Actualiza software 3) Comprueba cables/conexiones. ¿Se arregló?", {
    buttons: [
      {label:'Sí', onClick:()=>resolveSuccess()},
      {label:'No', onClick:()=>escalatePrompt('medium')}
    ]
  });
}

function resolveSuccess(){
  state.progress = 100;
  updateProgress();
  appendBotMessage("¡Perfecto! Me alegra que se haya resuelto. ¿Puedo ayudarte en algo más?", {
    buttons: [
      {label:'No, gracias', onClick:()=>appendBotMessage("Gracias por usar el asistente. Si vuelves a necesitar ayuda, aquí estaré.")},
      {label:'Sí, otra cosa', onClick:()=>appendBotMessage("Dime cómo puedo ayudarte.")},
    ]
  });
}

/* Escalado / ticket flow */
function escalatePrompt(severity = 'high'){
  // severity: high, medium, low
  appendBotMessage("Parece que no se resolvió. Antes de crear un ticket puedo intentar una serie de comprobaciones avanzadas y recopilar más datos para acotar el problema. ¿Qué te gustaría hacer?", {
    buttons:[
      {label:'Más comprobaciones', onClick:()=>advancedTroubleshoot(severity)},
      {label:'Crear ticket', onClick:()=>openTicketModal(severity)},
      {label:'Hablar con agente', onClick:()=>escalateToAgent(severity)}
    ]
  });
}

/* Advanced troubleshooting sequence: progressive, stateful checks before escalating */
function advancedTroubleshoot(severity){
  // step 1: ask for speed test
  appendBotMessage("Paso 1/3 — Por favor realiza un test de velocidad (ej. speedtest.net) y comparte el resultado aproximado (Mbps). ¿Puedes indicar el valor de descarga que obtuviste?", {
    buttons:[
      {label:'He hecho el test', onClick:()=>appendBotMessage("Perfecto. Indica el valor o escribe 'no sé' si no lo ves.")},
      {label:'No puedo ahora', onClick:()=>appendBotMessage("Entendido. Podemos seguir con otras comprobaciones sin el test.")},
      {label:'Cancelar', onClick:()=>appendBotMessage("Ok, volvamos al menú.")}
    ]
  });

  // next: offer guided checks
  appendBotMessage("Paso 2/3 — Comprobaciones avanzadas: 1) Verifica firmware del router 2) Prueba conectar por cable 3) Cambia canal Wi‑Fi (2.4/5 GHz) y observa mejoras. ¿Quieres que te guíe en alguno de estos?", {
    buttons:[
      {label:'Firmware', onClick:()=>appendBotMessage("Abre la configuración del router, busca 'Firmware' o 'Actualización' y aplica si hay disponible. ¿Pudiste comprobarlo?")},
      {label:'Conectar por cable', onClick:()=>appendBotMessage("Conecta un equipo por cable al router y comprueba si la conexión es estable. ¿Observas mejoras?")},
      {label:'Cambiar canal', onClick:()=>appendBotMessage("En la sección Wi‑Fi de tu router prueba cambiar de canal (p. ej. 1,6,11 en 2.4GHz) y reinicia la Wi‑Fi. ¿Se nota diferencia?")}
    ]
  });

  // final step: logs / capture
  appendBotMessage("Paso 3/3 — Si sigue sin funcionar, por favor adjunta una foto de los LEDs del router, una captura del test de velocidad o una descripción concreta del fallo; con eso preparo un ticket más completo. ¿Adjuntar ahora?", {
    buttons:[
      {label:'Adjuntar ahora', onClick:()=>triggerAttach()},
      {label:'Saltar y crear ticket', onClick:()=>openTicketModal(severity)},
      {label:'Volver al chat', onClick:()=>appendBotMessage("Volvemos al chat. ¿Deseas intentar algo más o crear ticket?")}
    ]
  });

  // slowly advance progress to reflect deeper troubleshooting
  stepAdvance();
  setTimeout(stepAdvance, 800);
  setTimeout(() => {
    appendBotMessage("He añadido las comprobaciones avanzadas al diagnóstico. Si después de completar estos pasos el problema persiste, puedo generar el ticket con toda la información recopilada.", {
      buttons:[
        {label:'Crear ticket ahora', onClick:()=>openTicketModal(severity)},
        {label:'Seguir intentando', onClick:()=>appendBotMessage("Perfecto, dime cuando completes los pasos y revisamos resultados.")}
      ]
    });
  }, 1200);
}

function openTicketModal(severity){
  // prepare summary
  const summary = buildTicketSummary(severity);
  ticketSummaryEl.innerHTML = summary;
  modal.classList.remove('hidden');
}

function closeModal(){ modal.classList.add('hidden'); }

function createTicket(){
  const id = `INC-${String(++state.ticketCounter).padStart(6,'0')}`;
  saveCounter(state.ticketCounter);
  const ticket = {
    id,
    createdAt: new Date().toISOString(),
    severity: state.currentFlow || 'general',
    meta: state.sessionMeta,
    history: state.history.slice(),
    status: 'Abierto',
    estimatedResolution: estimateResolution()
  };
  // push to history
  appendBotMessage(`He creado el ticket ${id}. Resumen: ${ticket.status}. Tiempo estimado: ${ticket.estimatedResolution}. Recibirás notificaciones en la app.`, {meta:{ticketId:id}});
  // store simulated ticket in localStorage
  const tickets = JSON.parse(localStorage.getItem('tickets')||'[]');
  tickets.push(ticket);
  localStorage.setItem('tickets', JSON.stringify(tickets));
  closeModal();
  renderStatus();
}

/* Escalate to human agent simulation */
function escalateToAgent(severity){
  appendBotMessage("Te conecto con un agente. Estás en cola. Tiempo estimado: ~3 min (simulado). ¿Deseas crear ticket mientras esperas?", {
    buttons:[
      {label:'Sí, crear ticket', onClick:()=>openTicketModal(severity)},
      {label:'No, esperar', onClick:()=>appendBotMessage("Perfecto, te notifico cuando el agente esté disponible.")}
    ]
  });
  // simulate agent join after timeout (non-blocking)
  setTimeout(() => {
    appendBotMessage("Agente humano: Hola, le atiendo. ¿Me confirmas tu número de cliente o línea para revisar el estado?", {
      buttons:[
        {label:'Compartir número (simulado)', onClick:()=>appendUserMessage("Compartido: " + (state.sessionMeta.clientId || 'N/A'))},
        {label:'Prefiero no compartir', onClick:()=>appendBotMessage("Sin problema. Continuemos con información básica.")}
      ]
    });
  }, 8000);
}

/* Attachments */
function handleAttachment(e){
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const att = {name:file.name, type:file.type, size:file.size, url};
  appendUserMessage(`Adjunto: ${file.name}`, {attach:att});
  // simulate context recognition from filename or simple OCR (mock)
  const ctx = detectAttachmentContext(file.name);
  appendBotMessage(`He detectado: ${ctx}. Esto se añade al diagnóstico.`, {});
  // Save attachment in last history entry
  const last = state.history[state.history.length-1];
  if (last) { last.attach = att; saveState(); }
  e.target.value = ''; // reset
}

/* Utilities and helpers */
function pushHistory(msg){
  state.history.push(msg);
  saveState();
}

function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function renderHistory(){
  // load from storage if exists
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (stored){
    state = {...state, ...stored};
  }
  chatEl.innerHTML = '';
  (state.history || []).forEach(renderMessage);
  updateProgress();
}

function updateProgress(){
  const p = state.progress || 0;
  progressFill.style.width = p + '%';
  progressPercent.textContent = p + '%';
}

function stepAdvance(){
  state.progress = Math.min(100, (state.progress || 0) + 33);
  updateProgress();
}

/* Simulated environment detection */
function detectDevice(){
  const ua = navigator.userAgent || '';
  if (/mobile|android|iphone|ipad/i.test(ua)) return 'Móvil';
  return 'Escritorio';
}
function detectOS(){
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/win/i.test(ua)) return 'Windows';
  if (/mac/i.test(ua)) return 'macOS';
  return 'Desconocido';
}
function simulateNetworkState(){
  // random-ish but deterministic per session
  const seed = Date.now() % 1000;
  const lat = 30 + (seed % 80);
  const net = seed % 2 === 0 ? 'wifi' : 'mobile';
  return { network: net, latency: lat };
}

function getClientId(){
  // simulate logged-in or not
  const cid = localStorage.getItem('movistar_client_id');
  if (cid) return cid;
  // 50% chance to simulate logged in
  if (Math.random() > 0.5){
    const id = 'CL-' + Math.floor(Math.random()*900000+100000);
    localStorage.setItem('movistar_client_id', id);
    return id;
  }
  return null;
}

function detectAttachmentContext(filename){
  const t = filename.toLowerCase();
  if (t.includes('error') || t.includes('fail') || t.includes('fallo')) return 'Captura de error';
  if (t.includes('wifi') || t.includes('router')) return 'Captura relacionada con router/WiFi';
  if (t.includes('factura') || t.includes('bill')) return 'Documento de facturación';
  return 'Imagen adjunta (contexto no claro)';
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function labelFor(flow, subtype){
  const map = {
    movil: {llamadas:'problemas con llamadas', datos:'problemas con datos', sms:'envío/recepción de SMS'},
    tv: {imagen:'imagen', sonido:'sonido', no_enciende:'no enciende'},
    facturacion: {ver_factura:'ver factura', reclamar:'reclamar cobro', pago:'pago'}
  };
  return (map[flow] && map[flow][subtype]) || subtype;
}

function triggerAttach(){ attachInput.click(); }

function buildTicketSummary(severity){
  const s = state;
  const lines = [];
  lines.push(`<strong>Tipo:</strong> ${s.currentFlow || 'General'}`);
  lines.push(`<strong>Severidad (estimada):</strong> ${severity}`);
  lines.push(`<strong>ID cliente:</strong> ${s.sessionMeta.clientId || 'No disponible'}`);
  lines.push(`<strong>Dispositivo:</strong> ${s.sessionMeta.device} · ${s.sessionMeta.os}`);
  lines.push(`<strong>Red:</strong> ${s.sessionMeta.network.network} · latencia≈${s.sessionMeta.network.latency}ms`);
  lines.push(`<strong>Historial (últimos mensajes):</strong>`);
  const lastMsgs = s.history.slice(-8).map(m => `${m.who === 'user' ? 'Tú' : 'Asistente'}: ${escapeHtml(m.text)}`).join('<br>');
  lines.push(`<div style="margin-top:6px;font-size:13px;color:#334155">${lastMsgs}</div>`);
  return lines.join('<br>');
}

function estimateResolution(){
  // simple heuristic
  const sev = state.currentFlow;
  if (sev === 'internet') return '24-48h';
  if (sev === 'tv') return '48-72h';
  if (sev === 'facturacion') return '3-5 días hábiles';
  return '24-72h';
}

/* Quick actions from header/row */
function handleQuick(q){
  if (q === 'incidencia') return handleFlow('internet');
  handleFlow(q);
}

function renderStatus(){
  // show number of open tickets as status
  const tickets = JSON.parse(localStorage.getItem('tickets')||'[]');
  const open = tickets.filter(t => t.status !== 'Cerrado').length;
  statusEl.textContent = `Diagnóstico activo · ${open} incidencias abiertas (simulado)`;
}

/* Simple ticket counter persistence */
function loadCounter(){
  return Number(localStorage.getItem('ticket_counter') || '0');
}
function saveCounter(n){ localStorage.setItem('ticket_counter', String(n)); }

/* Toggle minimize - simple UI show/hide chat area */
let minimized = false;
function toggleMinimize(){
  minimized = !minimized;
  if (minimized){
    chatEl.style.display = 'none';
    document.getElementById('controls').style.display = 'none';
    minimizeBtn.textContent = '+';
    statusEl.textContent = 'Asistente minimizado';
  } else {
    chatEl.style.display = '';
    document.getElementById('controls').style.display = '';
    minimizeBtn.textContent = '—';
    renderStatus();
  }
}

/* On load: simulate retrieving app-continuity if "mobile app" present */
(function simulateOmnichannel(){
  // if another stored session exists (simulate mobile continuity), merge
  const mobileSession = localStorage.getItem('movistar_mobile_session');
  if (mobileSession){
    appendBotMessage("Nota: hemos recuperado tu conversación desde la app móvil para continuidad omnicanal (simulado).");
  } else {
    // small chance to create a simulated mobile session id for future continuity
    if (Math.random() < 0.3) localStorage.setItem('movistar_mobile_session','sim-'+Date.now());
  }
})();