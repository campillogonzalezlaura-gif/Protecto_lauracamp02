import { useState, useEffect, useRef } from 'react';
import { Send, Package, RefreshCcw } from 'lucide-react';

type Step = 'WELCOME' | 'ASK_ORDER_NUMBER' | 'ASK_USER_NAME' | 'ASK_ZIP_CODE' | 'ASK_ADDRESS' | 'CONFIRMATION' | 'RESULT' | 'ERROR_RECOVERY';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

interface UserData {
  orderNumber?: string;
  userName?: string;
  zipCode?: string;
  address?: string;
}

export default function CorreosChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState<Step>('WELCOME');
  const [inputValue, setInputValue] = useState('');
  const [userData, setUserData] = useState<UserData>({});
  const [errorCount, setErrorCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const welcome = async () => {
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      addBotMessage("Bienvenido a Correos Express, consulte aquí en tiempo real el estado de su envío.");
      setIsTyping(false);

      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      addBotMessage("Para localizar su paquete necesita el número del pedido... ¿Quiere otra forma?");
      setIsTyping(false);
      setCurrentStep('ASK_ORDER_NUMBER');
    };
    welcome();
  }, []);

  const addBotMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      text,
      sender: 'bot',
      timestamp: new Date()
    }]);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      text,
      sender: 'user',
      timestamp: new Date()
    }]);
  };

  const validateOrderNumber = (num: string) => {
    const cleanNum = num.replace(/\s/g, '');
    return /^\d{9,12}$/.test(cleanNum);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    addUserMessage(userText);
    setInputValue('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    switch (currentStep) {
      case 'ASK_ORDER_NUMBER':
        if (userText.toLowerCase().includes('otra forma') || userText.toLowerCase().includes('no') || userText.toLowerCase().includes('no lo tengo')) {
          addBotMessage("No se preocupe. Dígame su nombre completo para buscarlo en el sistema.");
          setCurrentStep('ASK_USER_NAME');
        } else if (validateOrderNumber(userText)) {
          setUserData(prev => ({ ...prev, orderNumber: userText }));
          addBotMessage("Perfecto. Ahora, por favor, facilíteme el código postal de destino.");
          setCurrentStep('ASK_ZIP_CODE');
          setErrorCount(0);
        } else {
          const newErrorCount = errorCount + 1;
          setErrorCount(newErrorCount);
          if (newErrorCount >= 2) {
            addBotMessage("Ese localizador no aparece en nuestra base de datos. Compruebe que todos los datos son correctos. ¿Necesita otra forma de identificación?");
            setCurrentStep('ERROR_RECOVERY');
          } else {
            addBotMessage("El número de pedido debe tener entre 9 y 12 dígitos numéricos. Por favor, inténtelo de nuevo.");
          }
        }
        break;

      case 'ASK_USER_NAME':
        setUserData(prev => ({ ...prev, userName: userText }));
        addBotMessage(`Gracias, ${userText}. Para desambiguar los resultados, ¿cuál es el código postal de entrega?`);
        setCurrentStep('ASK_ZIP_CODE');
        break;

      case 'ASK_ZIP_CODE':
        if (/^\d{5}$/.test(userText)) {
          setUserData(prev => ({ ...prev, zipCode: userText }));
          if (userData.orderNumber) {
            addBotMessage(`Su paquete es ${userData.orderNumber} con código postal ${userText} ¿es correcto?`);
            setCurrentStep('CONFIRMATION');
          } else {
            addBotMessage("Para mayor seguridad, ¿podría indicarme la dirección de entrega?");
            setCurrentStep('ASK_ADDRESS');
          }
        } else {
          addBotMessage("Por favor, introduzca un código postal válido (5 dígitos).");
        }
        break;

      case 'ASK_ADDRESS':
        setUserData(prev => ({ ...prev, address: userText }));
        addBotMessage(`Confirmamos los datos: Envío para ${userData.userName} en ${userText}, CP ${userData.zipCode}. ¿Es correcto?`);
        setCurrentStep('CONFIRMATION');
        break;

      case 'CONFIRMATION':
        if (userText.toLowerCase().includes('sí') || userText.toLowerCase().includes('si') || userText.toLowerCase().includes('correcto')) {
          addBotMessage("Consultando el estado de su envío...");
          await new Promise(resolve => setTimeout(resolve, 1500));
          addBotMessage("¡Localizado! Su pedido se encuentra actualmente 'En reparto'. La entrega estimada es hoy antes de las 19:00h.");
          setCurrentStep('RESULT');
        } else {
          addBotMessage("Entiendo. Vamos a empezar de nuevo para asegurar que los datos son correctos.");
          setUserData({});
          setCurrentStep('ASK_ORDER_NUMBER');
          addBotMessage("Para localizar su paquete necesita el número del pedido... ¿Quiere otra forma?");
        }
        break;

      case 'ERROR_RECOVERY':
        if (userText.toLowerCase().includes('sí') || userText.toLowerCase().includes('si') || userText.toLowerCase().includes('otra')) {
          addBotMessage("De acuerdo. Dígame su nombre completo para buscarlo.");
          setCurrentStep('ASK_USER_NAME');
          setErrorCount(0);
        } else {
          addBotMessage("Entendido. Le transfiero con un agente especializado para que le ayude personalmente. Un momento, por favor...");
          setCurrentStep('RESULT');
        }
        break;
    }

    setIsTyping(false);
  };

  const handleReset = () => {
    setMessages([]);
    setCurrentStep('WELCOME');
    setInputValue('');
    setUserData({});
    setErrorCount(0);
    setIsTyping(false);
    hasInitialized.current = false;
    
    const welcome = async () => {
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      addBotMessage("Bienvenido a Correos Express, consulte aquí en tiempo real el estado de su envío.");
      setIsTyping(false);

      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      addBotMessage("Para localizar su paquete necesita el número del pedido... ¿Quiere otra forma?");
      setIsTyping(false);
      setCurrentStep('ASK_ORDER_NUMBER');
    };
    welcome();
  };

  return (
    <div className="correos-widget">
      {/* Header */}
      <header className="correos-header">
        <div className="correos-brand">
          <div className="correos-logo">
            <Package className="text-slate-900" size={24} />
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight">Correos Express</h1>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <span className="correos-status-dot"></span>
              Asistente Virtual • Online
            </p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="correos-reset-btn"
          title="Reiniciar chat"
        >
          <RefreshCcw size={18} />
        </button>
      </header>

      {/* Chat Container */}
      <main className="correos-chat">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`correos-message msg-${msg.sender}`}
          >
            <p className="msg-text">{msg.text}</p>
            <span className="msg-time">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="correos-typing">
            <span className="typing-dot"></span>
            <span className="typing-dot"></span>
            <span className="typing-dot"></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <footer className="correos-input-area">
        <div className="correos-input-wrapper">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escriba su mensaje..."
            className="correos-input"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="correos-send-btn"
          >
            <Send size={18} />
          </button>
        </div>
      </footer>
    </div>
  );
}
