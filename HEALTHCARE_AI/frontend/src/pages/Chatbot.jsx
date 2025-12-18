import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, ChevronLeft, Send, Loader } from 'lucide-react';
import api from '../api/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

/* ---------------- MODE SWITCH ---------------- */
const modes = ['Friend'];

const ModeSwitch = ({ mode, setMode }) => (
  <div className="flex gap-1 bg-white/70 dark:bg-slate-800 p-1 rounded-full">
    {modes.map((m) => (
      <button
        key={m}
        onClick={() => setMode(m)}
        className={`px-4 py-1 rounded-full text-sm font-medium transition
          ${
            mode === m
              ? 'bg-teal-600 text-white'
              : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-slate-700'
          }`}
      >
        {m}
      </button>
    ))}
  </div>
);

/* ---------------- CHATBOT ---------------- */
const Chatbot = ({ onBack }) => {
  const [mode, setMode] = useState('Friend');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Heyy 😊 How are you doing today? I'm here with you — whether you want to talk, ask something, or just vent a little.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ---------------- PLACEHOLDER BY MODE ---------------- */
  const placeholderByMode = {
    Friend: 'Talk to me… what’s been on your mind?'
  };

  /* ---------------- SEND MESSAGE ---------------- */
  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      // 🔥 SEND MODE TO BACKEND
      const response = await api.sendMessage(currentInput);

      const aiMessage = {
        role: 'assistant',
        content: response.message || response.response,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMessage]);

      /* --------- EMERGENCY KEYWORDS (FRIEND MODE) --------- */
      if (
        mode === 'Friend' &&
        currentInput
          .toLowerCase()
          .match(/suicide|kill myself|self-harm|end my life/)
      ) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            isEmergency: true,
            content:
              "Hey… I’m really glad you told me this. You don’t have to go through it alone.\n\n" +
              "If you’re feeling unsafe right now, please reach out immediately:\n\n" +
              "• **Suicide Prevention Lifeline (US):** 988\n" +
              "• **Crisis Text Line:** Text HOME to 741741\n" +
              "• **International Help:** https://www.opencounseling.com/suicide-hotlines\n\n" +
              "You matter. I’m here with you, and help is available 🤍",
            timestamp: new Date()
          }
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "Hmm… something went wrong on my end. Can you try sending that again?",
          timestamp: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-teal-100 via-indigo-100 to-emerald-100 dark:from-slate-900 dark:via-slate-950 dark:to-black">
      {/* HEADER */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-white/40 dark:border-slate-700 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <div className="flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-xl font-bold">AI Health Assistant</h1>
          </div>

          {/* MODE SWITCH */}
          <ModeSwitch mode={mode} setMode={setMode} />
        </div>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl animate-fade-slide
                  ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-teal-600 to-emerald-600 text-white rounded-br-sm shadow-lg'
                      : msg.isEmergency
                      ? 'bg-rose-100 dark:bg-rose-900/30 border border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-300'
                      : 'bg-white/90 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-md rounded-bl-sm'
                  }`}
              >
                <p className="whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </p>
                <p className="text-[11px] mt-2 opacity-70">
                  {msg.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/90 dark:bg-slate-900 px-4 py-3 rounded-2xl shadow-md">
                <Loader className="w-5 h-5 animate-spin" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* INPUT */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur border-t border-white/40 dark:border-slate-700 p-4">
        <div className="max-w-4xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={placeholderByMode[mode]}
            className="input flex-1 rounded-full"
            disabled={loading}
          />

          <Button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="rounded-full px-4"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
