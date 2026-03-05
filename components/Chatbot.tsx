import React, { useState, useEffect, useRef } from 'react';
import { Chat } from "@google/genai";
import { createAtulChatSession } from '../services/geminiService';
import CloseIcon from './icons/CloseIcon';
import SendIcon from './icons/SendIcon';
import type { Message } from '../types';
import { PROFILE_DATA } from '../constants';

interface ChatbotProps {
  onClose: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose }) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = () => {
      const session = createAtulChatSession();
      setChat(session);
      setMessages([
        {
          role: 'model',
          text: "Hi there! I'm Atul's AI assistant. Feel free to ask me anything about his skills, projects, or experience.",
        }
      ]);
    };
    initChat();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chat.sendMessage({ message: input });
      const modelMessage: Message = { role: 'model', text: response.text };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = { role: 'model', text: "Sorry, I encountered an error. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-[var(--bg-main)]/80 backdrop-blur-sm animate-fade-in sm:items-center"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg h-[80vh] bg-[var(--bg-secondary)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border-primary)] shadow-2xl flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-[var(--border-primary)] flex-shrink-0">
          <div className="flex items-center space-x-3">
            <img src={PROFILE_DATA.avatarUrl} alt="Atul Harsha" className="w-10 h-10 rounded-full"/>
            <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">AI Assistant</h2>
                <p className="text-xs text-green-400">Online</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
            <CloseIcon />
          </button>
        </header>

        <main className="flex-1 p-4 overflow-y-auto space-y-4 carousel-scrollbar">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${msg.role === 'user' ? 'bg-[var(--accent-primary)] text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap font-light">{msg.text}</p>
                ) : (
                  <div
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: window.marked.parse(msg.text) }}
                  />
                )}
              </div>
            </div>
          ))}
           {isLoading && (
              <div className="flex justify-start">
                  <div className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">
                      <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-[var(--text-muted)] rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                          <span className="w-2 h-2 bg-[var(--text-muted)] rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                          <span className="w-2 h-2 bg-[var(--text-muted)] rounded-full animate-pulse"></span>
                      </div>
                  </div>
              </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 border-t border-[var(--border-primary)] flex-shrink-0">
          <form onSubmit={handleSubmit} className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my projects, skills..."
              disabled={isLoading}
              className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-full py-3 px-5 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-shadow disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-[var(--accent-primary)] text-white rounded-full p-3.5 hover:bg-[var(--accent-secondary)] transition-transform hover:scale-110 disabled:bg-[var(--text-muted)] disabled:scale-100"
              aria-label="Send message"
            >
              <SendIcon />
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
};

export default Chatbot;