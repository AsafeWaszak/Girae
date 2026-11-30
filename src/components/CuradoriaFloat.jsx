import React, { useState, useRef, useEffect } from 'react';

const WEB3FORMS_KEY = "fcf3a58b-a588-4273-b30d-52145298f8c8";

export default function CuradoriaFloat() {
  const [aberto, setAberto] = useState(false);
  const [mostrarBalao, setMostrarBalao] = useState(true);
  const [texto, setTexto] = useState('');
  const [mensagens, setMensagens] = useState([
    { autor: 'bot', texto: 'Qual produto deseja o preço mais barato?' }
  ]);

  const fimChatRef = useRef(null);

  useEffect(() => {
    if (aberto && fimChatRef.current) {
      fimChatRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [mensagens, aberto]);

  const enviarMensagem = (e) => {
    e.preventDefault();
    const pedido = texto.trim();
    if (!pedido) return;

    setMensagens((prev) => [...prev, { autor: 'usuario', texto: pedido }]);
    setTexto('');

    if (WEB3FORMS_KEY !== "COLE_SUA_CHAVE_AQUI") {
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Novo pedido de curadoria - GIRAE",
          message: pedido,
        }),
      }).catch(() => {});
    }

    setTimeout(() => {
      setMensagens((prev) => [
        ...prev,
        {
          autor: 'bot',
          texto: 'Ok, obrigado pelo produto, sua curadoria estará no site em 24h.'
        }
      ]);
    }, 500);
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '8px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {aberto && (
        <div
          style={{
            width: '290px',
            maxWidth: 'calc(100vw - 32px)',
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.16)',
            border: '1px solid #e5e7eb',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              backgroundColor: '#111827',
              color: '#ffffff',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            <span>Curadoria 24h</span>
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar chat"
              style={{
                background: 'none',
                border: 'none',
                color: '#d1d5db',
                cursor: 'pointer',
                fontSize: '18px',
                lineHeight: 1,
                padding: '0 2px',
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              padding: '12px',
              height: '190px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              backgroundColor: '#f9fafb',
            }}
          >
            {mensagens.map((msg, i) => (
              <div
                key={i}
                style={{
                  alignSelf: msg.autor === 'usuario' ? 'flex-end' : 'flex-start',
                  backgroundColor: msg.autor === 'usuario' ? '#111827' : '#ffffff',
                  color: msg.autor === 'usuario' ? '#ffffff' : '#1f2937',
                  border: msg.autor === 'usuario' ? 'none' : '1px solid #e5e7eb',
                  padding: '8px 11px',
                  borderRadius: '11px',
                  fontSize: '12.5px',
                  lineHeight: 1.4,
                  maxWidth: '85%',
                  wordBreak: 'break-word',
                }}
              >
                {msg.texto}
              </div>
            ))}
            <div ref={fimChatRef} />
          </div>

          <form
            onSubmit={enviarMensagem}
            style={{
              display: 'flex',
              gap: '6px',
              padding: '8px',
              borderTop: '1px solid #e5e7eb',
              backgroundColor: '#ffffff',
            }}
          >
            <input
              type="text"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Digite o produto ou link..."
              style={{
                flex: 1,
                fontSize: '12.5px',
                padding: '7px 10px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                outline: 'none',
                color: '#111827',
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: '#111827',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '7px 12px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {!aberto && mostrarBalao && (
          <div
            onClick={() => setAberto(true)}
            style={{
              position: 'relative',
              backgroundColor: '#ffffff',
              color: '#1f2937',
              fontSize: '12px',
              lineHeight: 1.35,
              padding: '8px 24px 8px 12px',
              borderRadius: '14px 14px 4px 14px',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
              border: '1px solid #e5e7eb',
              maxWidth: '215px',
              cursor: 'pointer',
            }}
          >
            Adicione um produto e nós fazemos a curadoria em 24h
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMostrarBalao(false);
              }}
              aria-label="Esconder balão"
              style={{
                position: 'absolute',
                top: '4px',
                right: '6px',
                background: 'none',
                border: 'none',
                color: '#9ca3af',
                fontSize: '14px',
                lineHeight: 1,
                cursor: 'pointer',
                padding: '0 2px',
              }}
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setAberto((prev) => !prev)}
          aria-label="Abrir curadoria"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            backgroundColor: '#111827',
            color: '#ffffff',
            border: 'none',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}