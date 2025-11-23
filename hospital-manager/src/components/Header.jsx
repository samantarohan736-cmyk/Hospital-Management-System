import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart, LogOut, User, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const user = JSON.parse(localStorage.getItem('user') || '{"name": "Guest", "role": "Visitor"}');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/80 backdrop-blur-md shadow-lg py-2'
                    : 'bg-white shadow-sm py-4'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="flex items-center space-x-2 cursor-pointer group"
                    onClick={() => navigate('/home')}
                >
                    <div className="relative">
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut"
                            }}
                            className="text-red-500"
                        >
                            <Heart className="h-9 w-9 fill-current drop-shadow-md" />
                        </motion.div>
                        <Activity className="absolute inset-0 h-9 w-9 text-white scale-50" />
                    </div>
                    <span className="text-2xl font-bold text-gray-800 tracking-tight group-hover:text-indigo-600 transition-colors">
                        Medi<span className="text-indigo-600 group-hover:text-pink-500 transition-colors">Care</span>
                    </span>
                </motion.div>

                <nav className="hidden md:flex space-x-8">
                    {['Home', 'Services', 'Doctors', 'Contact'].map((item, index) => (
                        <motion.a
                            key={item}
                            href="#"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative text-gray-600 hover:text-indigo-600 font-medium transition-colors group py-2"
                        >
                            {item}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full" />
                        </motion.a>
                    ))}
                </nav>

                <div className="relative">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className={`flex items-center space-x-3 transition-all px-4 py-2 rounded-full border outline-none focus:ring-2 focus:ring-indigo-500 ${isProfileOpen
                                ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-100'
                                : 'bg-gray-50 hover:bg-white border-gray-200 hover:shadow-md'
                            }`}
                    >
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                            {user.name.charAt(0)}
                        </div>
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-bold text-gray-700 leading-none">{user.name}</p>
                            <p className="text-xs text-indigo-500 font-medium capitalize mt-0.5">{user.role}</p>
                        </div>
                        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isProfileOpen ? 'rotate-180 text-indigo-500' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                        {isProfileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95, rotateX: -10 }}
                                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95, rotateX: 10 }}
                                transition={{ duration: 0.2 }}
                                className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 ring-1 ring-black/5 overflow-hidden"
                            >
                                <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100">
                                    <p className="text-sm font-bold text-gray-800">{user.name}</p>
                                    <p className="text-xs text-indigo-600 font-medium capitalize">{user.role}</p>
                                </div>

                                <div className="p-2">
                                    <button className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl flex items-center gap-3 transition-all group">
                                        <div className="p-1.5 bg-gray-100 group-hover:bg-indigo-100 rounded-lg transition-colors">
                                            <User className="h-4 w-4 text-gray-500 group-hover:text-indigo-600" />
                                        </div>
                                        View Profile
                                    </button>

                                    <div className="my-1 border-t border-gray-100"></div>

                                    <button
                                        onClick={handleLogout}
                                        className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl flex items-center gap-3 transition-all group"
                                    >
                                        <div className="p-1.5 bg-red-50 group-hover:bg-red-100 rounded-lg transition-colors">
                                            <LogOut className="h-4 w-4 text-red-500 group-hover:text-red-600" />
                                        </div>
                                        Sign Out
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
};

export default Header;
