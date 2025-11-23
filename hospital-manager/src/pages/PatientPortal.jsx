import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, CreditCard, CheckCircle } from 'lucide-react';
import AIDoctor from '../components/AIDoctor';

const PatientPortal = ({ patients }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [foundPatient, setFoundPatient] = useState(null);
    const [showSearch, setShowSearch] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        const patient = patients.find(p => p.name.toLowerCase() === searchTerm.toLowerCase());
        setFoundPatient(patient || 'not-found');
    };

    const handlePay = () => {
        alert('Payment Gateway Integration Coming Soon!');
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Header />
            <main>
                <Hero
                    isPatient={true}
                    onMyDetailsClick={() => {
                        setShowSearch(true);
                        // Smooth scroll to search section
                        document.getElementById('patient-search').scrollIntoView({ behavior: 'smooth' });
                    }}
                />

                <div id="patient-search" className="container mx-auto px-4 py-16 min-h-[600px]">
                    <AnimatePresence>
                        {showSearch && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="max-w-2xl mx-auto"
                            >
                                <div className="text-center mb-10">
                                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Access Your Medical Records</h2>
                                    <p className="text-gray-500">Enter your full name to view your history and pending bills.</p>
                                </div>

                                <form onSubmit={handleSearch} className="flex gap-4 mb-12">
                                    <div className="relative flex-1">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder="Enter your full name..."
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none text-lg"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-pink-200 transition-all"
                                    >
                                        Search
                                    </button>
                                </form>

                                {foundPatient && foundPatient !== 'not-found' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
                                    >
                                        <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-8 text-white">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-3xl font-bold mb-2">{foundPatient.name}</h3>
                                                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                                                        {foundPatient.type}
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <p className="opacity-80 text-sm">Patient ID</p>
                                                    <p className="font-mono font-bold text-xl">#{foundPatient.id}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-8">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-3 text-gray-600">
                                                        <FileText className="h-5 w-5 text-pink-500" />
                                                        <span className="font-medium">Diagnosis:</span>
                                                        <span>{foundPatient.disease}</span>
                                                    </div>
                                                    <div className="p-4 bg-gray-50 rounded-xl">
                                                        <p className="text-sm text-gray-500 mb-2">Prescribed Medicine</p>
                                                        <p className="font-medium text-gray-800">{foundPatient.medicine}</p>
                                                    </div>
                                                </div>

                                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-between">
                                                    <div>
                                                        <p className="text-sm text-gray-500 mb-1">Total Payable Amount</p>
                                                        <p className="text-4xl font-bold text-gray-900">${foundPatient.amount || '0.00'}</p>
                                                    </div>
                                                    <button
                                                        onClick={handlePay}
                                                        className="mt-4 w-full bg-gray-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                                                    >
                                                        <CreditCard className="h-5 w-5" />
                                                        Pay Now
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-xl">
                                                <CheckCircle className="h-5 w-5" />
                                                <p className="text-sm font-medium">Your record is up to date. Last visit: {foundPatient.date}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {foundPatient === 'not-found' && (
                                    <div className="text-center p-8 bg-red-50 rounded-2xl text-red-600">
                                        <p className="font-bold">No patient found with that name.</p>
                                        <p className="text-sm">Please check the spelling and try again.</p>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <AIDoctor />
            </main>
            <Footer />
        </div>
    );
};

export default PatientPortal;
