import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Send, Loader2, AlertCircle, Stethoscope, ShieldAlert } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';

const AIDoctor = () => {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            text: "**Hello! I'm Dr. AI.** \n\nI can help you with:\n* Preliminary symptom analysis\n* Explaining medical reports\n* General health and wellness tips\n\n*Please note: I am an AI, not a human doctor. Always consult a professional for medical advice.*"
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Access API key from environment variables
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setIsLoading(true);

        try {
            if (!apiKey) {
                throw new Error("API Key not found");
            }

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({
                model: "gemini-1.5-flash", // Using flash for faster responses, or keep gemini-pro if preferred
                systemInstruction: "You are Dr. AI, a professional, empathetic, and knowledgeable medical AI assistant. \n\nYour Role:\n- Provide preliminary medical insights based on symptoms described.\n- Explain medical terms and reports in simple language.\n- Offer general health and wellness advice.\n\nStrict Guidelines:\n- ALWAYS clarify that you are an AI and NOT a substitute for a real doctor.\n- If a user describes severe or life-threatening symptoms (chest pain, difficulty breathing, severe bleeding, etc.), IMMEDIATELY advise them to seek emergency medical help.\n- Do NOT diagnose serious conditions definitively; use phrases like 'This could suggest...' or 'Common causes include...'.\n- Keep responses concise, structured (use bullet points), and easy to read.\n- Maintain a calm and reassuring tone."
            });

            const chat = model.startChat({
                history: messages.map(m => ({
                    role: m.role === 'ai' ? 'model' : 'user',
                    parts: [{ text: m.text }],
                })),
            });

            const result = await chat.sendMessage(userMessage);
            const response = await result.response;
            const text = response.text();

            setMessages(prev => [...prev, { role: 'ai', text: text }]);
        } catch (error) {
            console.error("Error:", error);
            let errorMessage = "I'm having trouble connecting. Please check your internet connection.";

            if (error.message.includes("API Key")) {
                errorMessage = "System Error: API Key is missing or invalid. Please contact the administrator.";
            } else if (error.message) {
                errorMessage = `Connection Error: ${error.message}`;
            }

            setMessages(prev => [...prev, {
                role: 'ai',
                text: errorMessage
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="py-16 bg-gradient-to-b from-white to-indigo-50" id="ai-doctor">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto h-[700px]">

                    {/* Left Side - Avatar & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/3 flex flex-col space-y-6"
                    >
                        <div className="bg-white p-6 rounded-3xl shadow-xl border border-indigo-100 text-center">
                            <div className="relative inline-block mb-4">
                                <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                                <img
                                    src="https://api.dicebear.com/9.x/bottts/svg?seed=DrAI&backgroundColor=transparent"
                                    alt="AI Doctor"
                                    className="relative w-32 h-32 object-cover rounded-2xl shadow-md border-4 border-indigo-50 bg-indigo-100 mx-auto"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg flex items-center gap-1">
                                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                                    <span className="font-bold text-xs text-gray-700">Online</span>
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 mb-1">Dr. AI Assistant</h2>
                            <p className="text-indigo-600 font-medium text-sm mb-4">Powered by Google Gemini</p>

                            <div className="bg-indigo-50 rounded-xl p-3 text-xs text-indigo-800 text-left flex gap-2 items-start">
                                <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                <p>I am an AI assistant. My advice is for informational purposes only and does not replace professional medical consultation.</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex-1">
                            <div className="flex items-center gap-2 text-indigo-600 font-bold mb-4">
                                <Stethoscope className="h-5 w-5" />
                                <span>I can help with:</span>
                            </div>
                            <ul className="space-y-3">
                                {[
                                    "Symptom Analysis",
                                    "Medication Information",
                                    "Wellness Tips",
                                    "Report Explanation"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-600 text-sm bg-gray-50 p-3 rounded-xl">
                                        <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Right Side - Chat Interface */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-2/3 bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-100"
                    >
                        {/* Chat Header */}
                        <div className="bg-indigo-600 p-4 flex justify-between items-center text-white shadow-md z-10">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-lg">
                                    <Bot className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">Live Consultation</h3>
                                    <p className="text-indigo-100 text-xs">Always available</p>
                                </div>
                            </div>
                        </div>

                        {/* Disclaimer Banner */}
                        <div className="bg-amber-50 border-b border-amber-100 p-3 flex gap-3 items-start text-amber-800 text-xs">
                            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                            <p><strong>Disclaimer:</strong> This is an automated AI system. In case of emergency, please call your local emergency number immediately.</p>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-indigo-600'
                                            }`}>
                                            {msg.role === 'user' ? <Send className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                                        </div>

                                        <div className={`p-4 rounded-2xl shadow-sm ${msg.role === 'user'
                                            ? 'bg-indigo-600 text-white rounded-tr-none'
                                            : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                                            }`}>
                                            {msg.role === 'ai' ? (
                                                <div className="prose prose-sm max-w-none prose-indigo">
                                                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                                                </div>
                                            ) : (
                                                <p className="whitespace-pre-wrap">{msg.text}</p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="flex gap-3 max-w-[85%]">
                                        <div className="w-8 h-8 rounded-full bg-white border border-gray-200 text-indigo-600 flex items-center justify-center flex-shrink-0">
                                            <Bot className="w-5 h-5" />
                                        </div>
                                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex items-center gap-3">
                                            <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                                            <span className="text-gray-400 text-sm font-medium">Dr. AI is thinking...</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100">
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Describe your symptoms or ask a health question..."
                                    disabled={isLoading}
                                    className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 placeholder-gray-400"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !input.trim()}
                                    className="bg-indigo-600 text-white p-4 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 flex items-center justify-center min-w-[60px]"
                                >
                                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                                </button>
                            </div>
                            <p className="text-center text-xs text-gray-400 mt-3">
                                AI can make mistakes. Please verify important information.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AIDoctor;
