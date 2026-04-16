import { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';

const STORAGE_KEY = 'sanitas_assistant_v1';

interface Message {
  who: 'user' | 'bot';
  text: string;
  time: string;
  meta?: any;
  buttons?: { label: string; onClick: () => void }[];
}

interface SessionMeta {
  startAt: string;
  device: string;
  os: string;
  clientId: string | null;
}

interface AppState {
  history: Message[];
  sessionMeta: SessionMeta;
  currentFlow: string | null;
  progress: number;
  appointmentCounter: number;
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

function getClientId() {
  const cid = localStorage.getItem('sanitas_client_id');
  if (cid) return cid;
  if (Math.random() > 0.5) {
    const id = 'SAN-' + Math.floor(Math.random() * 900000 + 100000);
    localStorage.setItem('sanitas_client_id', id);
    return id;
  }
  return null;
}

function loadCounter() {
  return Number(localStorage.getItem('sanitas_appointment_counter') || '0');
}

function saveCounter(n: number) {
  localStorage.setItem('sanitas_appointment_counter', String(n));
}

function escapeHtml(s: string) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export default function SanitasChatbot() {
  const chatEl = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<AppState>({
    history: [],
    sessionMeta: {
      startAt: new Date().toISOString(),
      device: detectDevice(),
      os: detectOS(),
      clientId: getClientId(),
    },
    currentFlow: null,
    progress: 0,
    appointmentCounter: loadCounter(),
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [appointmentSummary, setAppointmentSummary] = useState('');
  const [minimized, setMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [severity, setSeverity] = useState('normal');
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
      const newProgress = Math.min(100, (prev.progress || 0) + 25);
      return { ...prev, progress: newProgress };
    });
  };

  const resolveSuccess = () => {
    setState((prev) => ({ ...prev, progress: 100 }));
    appendBotMessage(
      '¡Perfecto! Me alegra poder ayudarte. ¿Necesitas algo más?',
      {
        buttons: [
          {
            label: 'No, gracias',
            onClick: () =>
              appendBotMessage(
                'Gracias por usar el asistente de Sanitas. ¡Que tengas un buen día!'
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

  const escalateToAgent = (sev: string) => {
    appendBotMessage(
      'Entiendo que necesitas atención especializada. Te conecto con un agente sanitario. Tiempo estimado: ~2 min (simulado).',
      {
        buttons: [
          {
            label: 'Esperar agente',
            onClick: () =>
              appendBotMessage('Perfecto, te notifico cuando el agente esté disponible.'),
          },
        ],
      }
    );
    setTimeout(() => {
      appendBotMessage(
        'Agente sanitario: Hola, soy María, tu asesora de salud. ¿En qué puedo ayudarte?',
        {
          buttons: [
            {
              label: 'Consultar cita',
              onClick: () => appendUserMessage('Quiero consultar mi cita'),
            },
            {
              label: 'Urgencia',
              onClick: () =>
                appendBotMessage('Para urgencias, llama al 900 123 456 inmediatamente.'),
            },
          ],
        }
      );
    }, 6000);
  };

  const openAppointmentModal = (sev: string) => {
    setAppointmentSummary(buildAppointmentSummary(sev));
    setModalOpen(true);
  };

  const buildAppointmentSummary = (sev: string) => {
    const s = state;
    const lines = [];
    lines.push(`<strong>Tipo de consulta:</strong> ${s.currentFlow || 'General'}`);
    lines.push(`<strong>Prioridad:</strong> ${sev}`);
    lines.push(`<strong>Nº Afiliado:</strong> ${s.sessionMeta.clientId || 'No disponible'}`);
    lines.push(`<strong>Dispositivo:</strong> ${s.sessionMeta.device} · ${s.sessionMeta.os}`);
    lines.push(`<strong>Historial de conversación:</strong>`);
    const lastMsgs = s.history
      .slice(-6)
      .map((m) => `${m.who === 'user' ? 'Tú' : 'Asistente'}: ${escapeHtml(m.text)}`)
      .join('<br>');
    lines.push(
      `<div style="margin-top:6px;font-size:13px;color:#334155">${lastMsgs}</div>`
    );
    return lines.join('<br>');
  };

  const createAppointment = () => {
    const id = `CITA-${String(++state.appointmentCounter).padStart(6, '0')}`;
    saveCounter(state.appointmentCounter);
    const appointment = {
      id,
      createdAt: new Date().toISOString(),
      type: state.currentFlow || 'general',
      status: 'Confirmada',
      estimatedDate: estimateAppointmentDate(),
    };
    appendBotMessage(
      `He solicitado tu cita ${id}. Estado: ${appointment.status}. Fecha estimada: ${appointment.estimatedDate}. Recibirás confirmación por SMS/email.`
    );
    const appointments = JSON.parse(localStorage.getItem('sanitas_appointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('sanitas_appointments', JSON.stringify(appointments));
    setModalOpen(false);
  };

  const estimateAppointmentDate = () => {
    const sev = state.currentFlow;
    if (sev === 'urgencia') return '24-48h';
    if (sev === 'especialista') return '7-14 días';
    if (sev === 'general') return '3-7 días';
    return '5-10 días';
  };

  const labelFor = (flow: string, subtype: string) => {
    const map: Record<string, Record<string, string>> = {
      cita: {
        general: 'cita con médico general',
        especialista: 'cita con especialista',
        urgencia: 'consulta urgente',
        revision: 'revisión médica',
      },
      resultados: {
        analisis: 'resultados de análisis',
        radiografia: 'resultados de radiografía',
        otros: 'otros resultados',
      },
      receta: {
        renovar: 'renovar receta',
        solicitar: 'solicitar receta',
      },
    };
    return (map[flow] && map[flow][subtype]) || subtype;
  };

  const genericStep = (flow: string, subtype: string) => {
    stepAdvance();
    appendBotMessage(
      `Entiendo: necesitas ${labelFor(flow, subtype)}. Te guiaré con el proceso. ¿Deseas continuar?`,
      {
        buttons: [
          {
            label: 'Sí, continuar',
            onClick: () => followBasic(flow, subtype),
          },
          {
            label: 'Solicitar cita',
            onClick: () => openAppointmentModal('normal'),
          },
        ],
      }
    );
  };

  const followBasic = (flow: string, subtype: string) => {
    stepAdvance();
    appendBotMessage(
      'Para continuar, necesito verificar tu información. ¿Podrías confirmar tu número de afiliado?',
      {
        buttons: [
          { label: 'Confirmar número', onClick: () => resolveSuccess() },
          { label: 'No lo recuerdo', onClick: () => escalateToAgent('normal') },
        ],
      }
    );
  };

  const handleFlow = (flow: string) => {
    setState((prev) => ({ ...prev, currentFlow: flow, progress: 0 }));

    if (flow === 'cita') {
      appendBotMessage(
        '¿Qué tipo de cita necesitas?',
        {
          buttons: [
            { label: 'Médico General', onClick: () => genericStep('cita', 'general') },
            { label: 'Especialista', onClick: () => genericStep('cita', 'especialista') },
            { label: 'Urgencia', onClick: () => genericStep('cita', 'urgencia') },
            { label: 'Revisión', onClick: () => genericStep('cita', 'revision') },
          ],
        }
      );
    } else if (flow === 'resultados') {
      appendBotMessage('¿Qué tipo de resultados necesitas consultar?', {
        buttons: [
          { label: 'Análisis', onClick: () => genericStep('resultados', 'analisis') },
          { label: 'Radiografía', onClick: () => genericStep('resultados', 'radiografia') },
          { label: 'Otros', onClick: () => genericStep('resultados', 'otros') },
        ],
      });
    } else if (flow === 'receta') {
      appendBotMessage('¿Necesitas renovar una receta o solicitar una nueva?', {
        buttons: [
          { label: 'Renovar receta', onClick: () => genericStep('receta', 'renovar') },
          { label: 'Solicitar nueva', onClick: () => genericStep('receta', 'solicitar') },
        ],
      });
    } else if (flow === 'urgencia') {
      appendBotMessage(
        '⚠️ **Para emergencias médicas, llama al 112 o al 900 123 456 inmediatamente.**\n\nSi no es una emergencia pero necesitas atención urgente, puedo ayudarte a solicitar una cita prioritaria.',
        {
          buttons: [
            {
              label: 'Cita prioritaria',
              onClick: () => openAppointmentModal('urgente'),
            },
            { label: 'Hablar con agente', onClick: () => escalateToAgent('urgente') },
          ],
        }
      );
    }
  };

  const runAssistant = (userText: string) => {
    const t = userText.toLowerCase();
    if (/cita|consulta|pedir|reservar/.test(t)) return handleFlow('cita');
    if (/resultad|análisis|analitica|radiograf|prueba/.test(t)) return handleFlow('resultados');
    if (/receta|medicamento|pastilla|prescrip/.test(t)) return handleFlow('receta');
    if (/urgenc|emergenc|dolor fuerte|grave|urgente/.test(t)) return handleFlow('urgencia');
    appendBotMessage(
      'Gracias por tu mensaje. Para ayudarte mejor, ¿podrías indicarme si necesitas solicitar una cita, consultar resultados, gestionar una receta o es una urgencia?',
      {
        buttons: [
          { label: 'Solicitar cita', onClick: () => handleFlow('cita') },
          { label: 'Consultar resultados', onClick: () => handleFlow('resultados') },
          { label: 'Gestionar receta', onClick: () => handleFlow('receta') },
          { label: 'Urgencia', onClick: () => handleFlow('urgencia') },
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
        '¡Hola! Soy tu asistente de salud de Sanitas. ¿En qué puedo ayudarte hoy? Puedes solicitar citas, consultar resultados médicos o gestionar recetas.'
      );
    }
    
    setInitialized(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [initialized]);

  useEffect(() => {
    if (chatEl.current) {
      chatEl.current.scrollTop = chatEl.current.scrollHeight;
    }
  }, [state.history]);

  return (
    <div className="sanitas-widget">
      {/* Header */}
      <div className="sanitas-header">
        <div className="sanitas-brand">
          <div className="w-10 h-10 rounded-lg bg-[#00A3A0] flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <div>
            <strong className="text-base block">Asistente Sanitas</strong>
            <small className="text-xs text-gray-500 block">Tu salud, nuestra prioridad</small>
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
          <div ref={chatEl} className="sanitas-chat">
            {state.history.map((msg, idx) => (
              <div key={idx} className={`sanitas-msg msg-${msg.who}`}>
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
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="sanitas-controls">
            <div className="sanitas-quick">
              {['cita', 'resultados', 'receta', 'urgencia'].map((q) => (
                <button key={q} className="quick-btn" onClick={() => handleQuick(q)}>
                  {q === 'cita' && 'Solicitar Cita'}
                  {q === 'resultados' && 'Resultados'}
                  {q === 'receta' && 'Receta'}
                  {q === 'urgencia' && 'Urgencia'}
                </button>
              ))}
            </div>
            <div className="sanitas-compose">
              <input
                ref={inputRef}
                className="sanitas-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSend()}
                placeholder="Escribe tu consulta..."
              />
              <button className="sanitas-send" onClick={onSend}>
                Enviar
              </button>
            </div>
            <div className="sanitas-progress">
              <div className="sanitas-progress-bar">
                <div
                  className="sanitas-progress-fill"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
              <div className="sanitas-progress-text">{state.progress}%</div>
            </div>
          </div>
        </>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="sanitas-modal">
          <div className="sanitas-modal-content">
            <h3>Solicitar Cita Médica</h3>
            <div dangerouslySetInnerHTML={{ __html: appointmentSummary }} className="my-3 text-sm" />
            <div className="modal-actions">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded border cursor-pointer">
                Cancelar
              </button>
              <button className="px-4 py-2 rounded bg-[#00A3A0] text-white cursor-pointer" onClick={createAppointment}>
                Confirmar Cita
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
