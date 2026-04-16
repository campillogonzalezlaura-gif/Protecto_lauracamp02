import { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';

const STORAGE_KEY = 'movistar_assistant_v1';

interface Message {
  who: 'user' | 'bot';
  text: string;
  time: string;
  meta?: any;
  buttons?: { label: string; onClick: () => void }[];
  attach?: { name: string; type: string; size: number; url: string };
}

interface SessionMeta {
  startAt: string;
  device: string;
  os: string;
  clientId: string | null;
  network: { network: string; latency: number };
}

interface AppState {
  history: Message[];
  sessionMeta: SessionMeta;
  currentFlow: string | null;
  progress: number;
  ticketCounter: number;
}

function detectDevice() {
  const ua = navigator.userAgent || '';
  if (/mobile|android|iphone|ipad/i.test(ua)) return 'Móvil';
  return 'Escritorio';
}

function detectOS() {
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/win/i.test(ua)) return 'Windows';
  if (/mac/i.test(ua)) return 'macOS';
  return 'Desconocido';
}

function simulateNetworkState() {
  const seed = Date.now() % 1000;
  const lat = 30 + (seed % 80);
  const net = seed % 2 === 0 ? 'wifi' : 'mobile';
  return { network: net, latency: lat };
}

function getClientId() {
  const cid = localStorage.getItem('movistar_client_id');
  if (cid) return cid;
  if (Math.random() > 0.5) {
    const id = 'CL-' + Math.floor(Math.random() * 900000 + 100000);
    localStorage.setItem('movistar_client_id', id);
    return id;
  }
  return null;
}

function loadCounter() {
  return Number(localStorage.getItem('ticket_counter') || '0');
}

function saveCounter(n: number) {
  localStorage.setItem('ticket_counter', String(n));
}

function escapeHtml(s: string) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export default function MovistarChatbot() {
  const chatEl = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<AppState>({
    history: [],
    sessionMeta: {
      startAt: new Date().toISOString(),
      device: detectDevice(),
      os: detectOS(),
      clientId: getClientId(),
      network: simulateNetworkState(),
    },
    currentFlow: null,
    progress: 0,
    ticketCounter: loadCounter(),
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [ticketSummary, setTicketSummary] = useState('');
  const [minimized, setMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [severity, setSeverity] = useState('high');
  const [initialized, setInitialized] = useState(false);

  const pushHistory = (msg: Message) => {
    setState((prev) => {
      const newHistory = [...prev.history, msg];
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prev, history: newHistory }));
      return { ...prev, history: newHistory };
    });
  };

  const appendUserMessage = (text: string, meta?: any) => {
    const msg: Message = { who: 'user', text, time: dayjs().format('HH:mm'), meta };
    pushHistory(msg);
  };

  const appendBotMessage = (text: string, extra?: Partial<Message>) => {
    const msg: Message = {
      who: 'bot',
      text,
      time: dayjs().format('HH:mm'),
      ...extra,
    };
    pushHistory(msg);
  };

  const stepAdvance = () => {
    setState((prev) => {
      const newProgress = Math.min(100, (prev.progress || 0) + 33);
      return { ...prev, progress: newProgress };
    });
  };

  const resolveSuccess = () => {
    setState((prev) => ({ ...prev, progress: 100 }));
    appendBotMessage(
      '¡Perfecto! Me alegra que se haya resuelto. ¿Puedo ayudarte en algo más?',
      {
        buttons: [
          {
            label: 'No, gracias',
            onClick: () =>
              appendBotMessage(
                'Gracias por usar el asistente. Si vuelves a necesitar ayuda, aquí estaré.'
              ),
          },
          {
            label: 'Sí, otra cosa',
            onClick: () => appendBotMessage('Dime cómo puedo ayudarte.'),
          },
        ],
      }
    );
  };

  const escalatePrompt = (sev: string = 'high') => {
    setSeverity(sev);
    appendBotMessage(
      'Parece que no se resolvió. Antes de crear un ticket puedo intentar una serie de comprobaciones avanzadas y recopilar más datos para acotar el problema. ¿Qué te gustaría hacer?',
      {
        buttons: [
          {
            label: 'Más comprobaciones',
            onClick: () => advancedTroubleshoot(sev),
          },
          {
            label: 'Crear ticket',
            onClick: () => openTicketModal(sev),
          },
          {
            label: 'Hablar con agente',
            onClick: () => escalateToAgent(sev),
          },
        ],
      }
    );
  };

  const advancedTroubleshoot = (sev: string) => {
    appendBotMessage(
      'Paso 1/3 — Por favor realiza un test de velocidad (ej. speedtest.net) y comparte el resultado aproximado (Mbps). ¿Puedes indicar el valor de descarga que obtuviste?',
      {
        buttons: [
          {
            label: 'He hecho el test',
            onClick: () =>
              appendBotMessage('Perfecto. Indica el valor o escribe "no sé" si no lo ves.'),
          },
          {
            label: 'No puedo ahora',
            onClick: () =>
              appendBotMessage('Entendido. Podemos seguir con otras comprobaciones sin el test.'),
          },
          {
            label: 'Cancelar',
            onClick: () => appendBotMessage('Ok, volvamos al menú.'),
          },
        ],
      }
    );

    appendBotMessage(
      'Paso 2/3 — Comprobaciones avanzadas: 1) Verifica firmware del router 2) Prueba conectar por cable 3) Cambia canal Wi‑Fi (2.4/5 GHz) y observa mejoras. ¿Quieres que te guíe en alguno de estos?',
      {
        buttons: [
          {
            label: 'Firmware',
            onClick: () =>
              appendBotMessage(
                "Abre la configuración del router, busca 'Firmware' o 'Actualización' y aplica si hay disponible. ¿Pudiste comprobarlo?"
              ),
          },
          {
            label: 'Conectar por cable',
            onClick: () =>
              appendBotMessage(
                'Conecta un equipo por cable al router y comprueba si la conexión es estable. ¿Observas mejoras?'
              ),
          },
          {
            label: 'Cambiar canal',
            onClick: () =>
              appendBotMessage(
                'En la sección Wi‑Fi de tu router prueba cambiar de canal (p. ej. 1,6,11 en 2.4GHz) y reinicia la Wi‑Fi. ¿Se nota diferencia?'
              ),
          },
        ],
      }
    );

    appendBotMessage(
      'Paso 3/3 — Si sigue sin funcionar, por favor adjunta una foto de los LEDs del router, una captura del test de velocidad o una descripción concreta del fallo; con eso preparo un ticket más completo. ¿Adjuntar ahora?',
      {
        buttons: [
          {
            label: 'Adjuntar ahora',
            onClick: () => appendBotMessage('Función de adjunto simulada.'),
          },
          {
            label: 'Saltar y crear ticket',
            onClick: () => openTicketModal(sev),
          },
          {
            label: 'Volver al chat',
            onClick: () =>
              appendBotMessage('Volvemos al chat. ¿Deseas intentar algo más o crear ticket?'),
          },
        ],
      }
    );

    stepAdvance();
    setTimeout(stepAdvance, 800);
    setTimeout(() => {
      appendBotMessage(
        'He añadido las comprobaciones avanzadas al diagnóstico. Si después de completar estos pasos el problema persiste, puedo generar el ticket con toda la información recopilada.',
        {
          buttons: [
            {
              label: 'Crear ticket ahora',
              onClick: () => openTicketModal(sev),
            },
            {
              label: 'Seguir intentando',
              onClick: () =>
                appendBotMessage('Perfecto, dime cuando completes los pasos y revisamos resultados.'),
            },
          ],
        }
      );
    }, 1200);
  };

  const buildTicketSummary = (sev: string) => {
    const s = state;
    const lines = [];
    lines.push(`<strong>Tipo:</strong> ${s.currentFlow || 'General'}`);
    lines.push(`<strong>Severidad (estimada):</strong> ${sev}`);
    lines.push(`<strong>ID cliente:</strong> ${s.sessionMeta.clientId || 'No disponible'}`);
    lines.push(`<strong>Dispositivo:</strong> ${s.sessionMeta.device} · ${s.sessionMeta.os}`);
    lines.push(
      `<strong>Red:</strong> ${s.sessionMeta.network.network} · latencia≈${s.sessionMeta.network.latency}ms`
    );
    lines.push(`<strong>Historial (últimos mensajes):</strong>`);
    const lastMsgs = s.history
      .slice(-8)
      .map((m) => `${m.who === 'user' ? 'Tú' : 'Asistente'}: ${escapeHtml(m.text)}`)
      .join('<br>');
    lines.push(
      `<div style="margin-top:6px;font-size:13px;color:#334155">${lastMsgs}</div>`
    );
    return lines.join('<br>');
  };

  const openTicketModal = (sev: string) => {
    setTicketSummary(buildTicketSummary(sev));
    setModalOpen(true);
  };

  const createTicket = () => {
    const id = `INC-${String(++state.ticketCounter).padStart(6, '0')}`;
    saveCounter(state.ticketCounter);
    const ticket = {
      id,
      createdAt: new Date().toISOString(),
      severity: state.currentFlow || 'general',
      meta: state.sessionMeta,
      history: state.history.slice(),
      status: 'Abierto',
      estimatedResolution: estimateResolution(),
    };
    appendBotMessage(
      `He creado el ticket ${id}. Resumen: ${ticket.status}. Tiempo estimado: ${ticket.estimatedResolution}. Recibirás notificaciones en la app.`
    );
    const tickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    tickets.push(ticket);
    localStorage.setItem('tickets', JSON.stringify(tickets));
    setModalOpen(false);
  };

  const estimateResolution = () => {
    const sev = state.currentFlow;
    if (sev === 'internet') return '24-48h';
    if (sev === 'tv') return '48-72h';
    if (sev === 'facturacion') return '3-5 días hábiles';
    return '24-72h';
  };

  const escalateToAgent = (sev: string) => {
    appendBotMessage(
      'Te conecto con un agente. Estás en cola. Tiempo estimado: ~3 min (simulado). ¿Deseas crear ticket mientras esperas?',
      {
        buttons: [
          {
            label: 'Sí, crear ticket',
            onClick: () => openTicketModal(sev),
          },
          {
            label: 'No, esperar',
            onClick: () =>
              appendBotMessage('Perfecto, te notifico cuando el agente esté disponible.'),
          },
        ],
      }
    );
    setTimeout(() => {
      appendBotMessage(
        'Agente humano: Hola, le atiendo. ¿Me confirmas tu número de cliente o línea para revisar el estado?',
        {
          buttons: [
            {
              label: 'Compartir número (simulado)',
              onClick: () =>
                appendUserMessage(
                  'Compartido: ' + (state.sessionMeta.clientId || 'N/A')
                ),
            },
            {
              label: 'Prefiero no compartir',
              onClick: () =>
                appendBotMessage('Sin problema. Continuemos con información básica.'),
            },
          ],
        }
      );
    }, 8000);
  };

  const labelFor = (flow: string, subtype: string) => {
    const map: Record<string, Record<string, string>> = {
      movil: {
        llamadas: 'problemas con llamadas',
        datos: 'problemas con datos',
        sms: 'envío/recepción de SMS',
      },
      tv: { imagen: 'imagen', sonido: 'sonido', no_enciende: 'no enciende' },
      facturacion: {
        ver_factura: 'ver factura',
        reclamar: 'reclamar cobro',
        pago: 'pago',
      },
    };
    return (map[flow] && map[flow][subtype]) || subtype;
  };

  const genericStep = (flow: string, subtype: string) => {
    stepAdvance();
    appendBotMessage(
      `Entiendo: ${labelFor(flow, subtype)}. Te guiaré con comprobaciones básicas. ¿Deseas seguir?`,
      {
        buttons: [
          {
            label: 'Sí, guiarme',
            onClick: () => followBasic(flow, subtype),
          },
          {
            label: 'Crear ticket',
            onClick: () => escalatePrompt('medium'),
          },
        ],
      }
    );
  };

  const followBasic = (flow: string, subtype: string) => {
    stepAdvance();
    appendBotMessage(
      'Sigue estas comprobaciones: 1) Reinicia el dispositivo 2) Actualiza software 3) Comprueba cables/conexiones. ¿Se arregló?',
      {
        buttons: [
          { label: 'Sí', onClick: () => resolveSuccess() },
          { label: 'No', onClick: () => escalatePrompt('medium') },
        ],
      }
    );
  };

  const internetCheck = (restarted: boolean, data: any) => {
    stepAdvance();
    if (!restarted) {
      appendBotMessage(
        'Te recomiendo reiniciar tu router/dispositivo ahora: apaga 30s y vuelve a encender. ¿Se solucionó el problema?',
        {
          buttons: [
            { label: 'Sí, solucionado', onClick: () => resolveSuccess() },
            { label: 'No', onClick: () => escalatePrompt('high') },
          ],
        }
      );
    } else {
      const net = state.sessionMeta.network;
      appendBotMessage(
        `He detectado (simulado): red=${net}, latencia≈${state.sessionMeta.network.latency}ms. ¿Ves pérdida total de conexión o intermitente?`,
        {
          buttons: [
            { label: 'Sin servicio', onClick: () => escalatePrompt('high') },
            { label: 'Intermitente', onClick: () => escalatePrompt('medium') },
            { label: 'Leve', onClick: () => resolveSuccess() },
          ],
        }
      );
    }
  };

  const internetStep = (data: any) => {
    stepAdvance();
    appendBotMessage(
      'Bien. Vamos a comprobar pasos básicos. Indica si ya probaste reiniciar el router/dispositivo.',
      {
        buttons: [
          {
            label: 'Lo he reiniciado',
            onClick: () => internetCheck(true, data),
          },
          {
            label: 'No lo he reiniciado',
            onClick: () => internetCheck(false, data),
          },
          {
            label: 'No aplica',
            onClick: () => internetCheck(false, data),
          },
        ],
      }
    );
  };

  const handleFlow = (flow: string) => {
    setState((prev) => ({ ...prev, currentFlow: flow, progress: 0 }));

    if (flow === 'internet') {
      appendBotMessage(
        'Entiendo: problema con Internet. ¿Tienes conexión por WiFi o por datos móviles?',
        {
          buttons: [
            { label: 'WiFi', onClick: () => internetStep({ network: 'wifi' }) },
            {
              label: 'Datos móviles',
              onClick: () => internetStep({ network: 'mobile' }),
            },
            {
              label: 'No lo sé',
              onClick: () => internetStep({ network: 'unknown' }),
            },
          ],
        }
      );
    } else if (flow === 'movil') {
      appendBotMessage('¿El problema es con llamadas, datos o SMS?', {
        buttons: [
          { label: 'Llamadas', onClick: () => genericStep('movil', 'llamadas') },
          { label: 'Datos', onClick: () => genericStep('movil', 'datos') },
          { label: 'SMS', onClick: () => genericStep('movil', 'sms') },
        ],
      });
    } else if (flow === 'tv') {
      appendBotMessage('¿Tu TV tiene imagen, sonido o ambos fallan?', {
        buttons: [
          { label: 'Imagen', onClick: () => genericStep('tv', 'imagen') },
          { label: 'Sonido', onClick: () => genericStep('tv', 'sonido') },
          { label: 'No enciende', onClick: () => genericStep('tv', 'no_enciende') },
        ],
      });
    } else if (flow === 'facturacion') {
      appendBotMessage(
        'Para facturación: ¿quieres ver una factura, informar un cobro o consultar pagos?',
        {
          buttons: [
            {
              label: 'Ver factura',
              onClick: () => genericStep('facturacion', 'ver_factura'),
            },
            {
              label: 'Reclamar cobro',
              onClick: () => genericStep('facturacion', 'reclamar'),
            },
            { label: 'Pago', onClick: () => genericStep('facturacion', 'pago') },
          ],
        }
      );
    }
  };

  const runAssistant = (userText: string) => {
    const t = userText.toLowerCase();
    if (/factur|pago|recibo/.test(t)) return handleFlow('facturacion');
    if (/cobert|zona|señal|seÑal|cobertura/.test(t)) return handleFlow('cobertura');
    if (/router|wifi|wi-?fi|internet|latenc|ping/.test(t)) return handleFlow('internet');
    if (/tv|televisi|decodificador/.test(t)) return handleFlow('tv');
    if (/movil|móvil|sim|datos|llamad/.test(t)) return handleFlow('movil');
    appendBotMessage(
      'Gracias. Para entender mejor, ¿es un problema de Internet, Móvil, TV, Router o Facturación?',
      {
        buttons: [
          { label: 'Internet', onClick: () => handleFlow('internet') },
          { label: 'Móvil', onClick: () => handleFlow('movil') },
          { label: 'TV', onClick: () => handleFlow('tv') },
          { label: 'Facturación', onClick: () => handleFlow('facturacion') },
        ],
      }
    );
  };

  const onSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    appendUserMessage(text);
    setInputValue('');
    runAssistant(text);
  };

  const handleQuick = (q: string) => {
    if (q === 'incidencia') return handleFlow('internet');
    handleFlow(q);
  };

  // Initialize chat only once
  useEffect(() => {
    if (initialized) return;
    
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (stored && stored.history && stored.history.length > 0) {
      setState((prev) => ({ ...prev, ...stored }));
    } else {
      appendBotMessage(
        'Hola, soy tu asistente de soporte. ¿En qué puedo ayudarte hoy? Puedes usar las sugerencias rápidas o escribir tu consulta.'
      );
    }
    
    setInitialized(true);
    // Focus input after init
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [initialized]);

  useEffect(() => {
    if (chatEl.current) {
      chatEl.current.scrollTop = chatEl.current.scrollHeight;
    }
  }, [state.history]);

  return (
    <div className="movistar-widget">
      {/* Header */}
      <div className="movistar-header">
        <div className="movistar-brand">
          <img
            src="/Movistar+_Logo.png"
            alt="Movistar"
            className="w-10 h-10 rounded-lg"
          />
          <div>
            <strong className="text-base block">Asistente Movistar</strong>
            <small className="text-xs text-gray-500 block">Diagnóstico activo · Chat omnicanal</small>
          </div>
        </div>
        <button 
          onClick={() => setMinimized(!minimized)} 
          className="text-xl opacity-60 bg-transparent border-0 p-2 cursor-pointer"
          aria-label="Minimizar"
        >
          {minimized ? '+' : '—'}
        </button>
      </div>

      {!minimized && (
        <>
          {/* Chat area */}
          <div ref={chatEl} className="movistar-chat">
            {state.history.map((msg, idx) => (
              <div key={idx} className={`movistar-msg msg-${msg.who}`}>
                <div 
                  className="msg-text" 
                  dangerouslySetInnerHTML={{ __html: escapeHtml(msg.text) }} 
                />
                <span className="msg-meta">{msg.time}</span>
                {msg.buttons && (
                  <div className="msg-buttons">
                    {msg.buttons.map((b, i) => (
                      <button 
                        key={i} 
                        className="msg-btn" 
                        onClick={b.onClick}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                )}
                {msg.attach && (
                  <div className="mt-2">
                    {msg.attach.type.startsWith('image') ? (
                      <img
                        src={msg.attach.url}
                        className="max-w-[220px] rounded-lg block"
                        alt={msg.attach.name}
                      />
                    ) : (
                      <div className="p-2 rounded-lg bg-gray-50 border border-gray-200">
                        {msg.attach.name}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="movistar-controls">
            <div className="movistar-quick">
              {['internet', 'movil', 'tv', 'facturacion'].map((q) => (
                <button key={q} className="quick-btn" onClick={() => handleQuick(q)}>
                  {q === 'internet' && 'Internet'}
                  {q === 'movil' && 'Móvil'}
                  {q === 'tv' && 'TV'}
                  {q === 'facturacion' && 'Facturación'}
                </button>
              ))}
            </div>
            <div className="movistar-compose">
              <input
                ref={inputRef}
                className="movistar-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSend()}
                placeholder="Escribe tu consulta..."
              />
              <button className="movistar-send" onClick={onSend}>
                Enviar
              </button>
            </div>
            <div className="movistar-progress">
              <div className="movistar-progress-bar">
                <div
                  className="movistar-progress-fill"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
              <div className="movistar-progress-text">{state.progress}%</div>
            </div>
          </div>
        </>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="movistar-modal">
          <div className="movistar-modal-content">
            <h3>Crear Ticket</h3>
            <div dangerouslySetInnerHTML={{ __html: ticketSummary }} className="my-3 text-sm" />
            <div className="modal-actions">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded border cursor-pointer">
                Cancelar
              </button>
              <button className="px-4 py-2 rounded bg-green-600 text-white cursor-pointer" onClick={createTicket}>
                Crear Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
