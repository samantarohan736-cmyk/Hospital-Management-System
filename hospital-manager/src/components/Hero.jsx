import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Bot, Send, Activity, Shield, Sparkles, X, FileText } from 'lucide-react';

const Hero = ({ isPatient, onMyDetailsClick }) => {
    const [chatOpen, setChatOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hello! I am Dr. AI. How can I assist you today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            let response = "I understand. Based on your symptoms, I recommend consulting a specialist. Would you like to book an appointment?";
            if (userMsg.toLowerCase().includes('headache')) {
                response = "Headaches can be caused by stress or dehydration. Please drink water and rest. If it persists, book a checkup.";
            } else if (userMsg.toLowerCase().includes('fever')) {
                response = "A fever indicates your body is fighting an infection. Monitor your temperature and stay hydrated.";
            }

            setMessages(prev => [...prev, { type: 'bot', text: response }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">

                {/* Centered Content */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-300 mb-8 mx-auto">
                        <Sparkles className="h-4 w-4" />
                        <span className="text-sm font-medium">Next Gen Healthcare</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
                        Your Health, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                            Elevated by AI
                        </span>
                    </h1>

                    <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
                        Experience the synergy of compassionate care and advanced artificial intelligence.
                        Get instant preliminary diagnosis and manage your health journey seamlessly.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/30 transition-all"
                        >
                            Book Appointment <ArrowRight className="h-5 w-5" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setChatOpen(true)}
                            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold border border-white/20 transition-all flex items-center gap-2"
                        >
                            <Bot className="h-5 w-5" />
                            Talk to Dr. AI
                        </motion.button>

                        {isPatient && (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onMyDetailsClick}
                                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-pink-500/30 transition-all"
                            >
                                <FileText className="h-5 w-5" />
                                My Medical Records
                            </motion.button>
                        )}
                    </div>

                    <div className="mt-16 flex justify-center items-center gap-12 text-gray-400">
                        <div className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-indigo-400" />
                            <span>Secure Data</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Activity className="h-5 w-5 text-indigo-400" />
                            <span>24/7 Monitoring</span>
                        </div>
                    </div>
                </motion.div>

                {/* AI Doctor Modal Overlay */}
                <AnimatePresence>
                    {chatOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                            onClick={() => setChatOpen(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
                            >
                                {/* Chat Header */}
                                <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 flex items-center justify-center">
                                                <Bot className="h-6 w-6 text-white" />
                                            </div>
                                            <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-gray-900 rounded-full"></span>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold">Dr. AI Assistant</h3>
                                            <p className="text-xs text-indigo-300">Always Online</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setChatOpen(false)}
                                        className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                {/* Chat Body */}
                                <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar min-h-[300px]">
                                    {messages.map((msg, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.type === 'user'
                                                    ? 'bg-indigo-600 text-white rounded-tr-none'
                                                    : 'bg-white/10 text-gray-200 rounded-tl-none'
                                                }`}>
                                                {msg.text}
                                            </div>
                                        </motion.div>
                                    ))}
                                    {isTyping && (
                                        <div className="flex justify-start">
                                            <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1">
                                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Chat Input */}
                                <div className="p-4 border-t border-white/10 bg-white/5">
                                    <form onSubmit={handleSend} className="relative">
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            placeholder="Describe your symptoms..."
                                            className="w-full bg-gray-800/50 text-white border border-white/10 rounded-full py-3 pl-4 pr-12 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-500"
                                        />
                                        <button
                                            type="submit"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 rounded-full text-white hover:bg-indigo-700 transition-colors"
                                        >
                                            <Send className="h-4 w-4" />
                                        </button>
                                    </form>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Hero;
