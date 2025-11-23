import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, User, Calendar, Mail, Pill, Activity, DollarSign } from 'lucide-react';

const PatientForm = ({ onAddPatient }) => {
    const [patient, setPatient] = useState({
        name: '',
        type: 'Outpatient',
        email: '',
        dob: '',
        medicine: '',
        disease: '',
        amount: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddPatient({ ...patient, id: Date.now(), date: new Date().toLocaleDateString() });
        setPatient({ name: '', type: 'Outpatient', email: '', dob: '', medicine: '', disease: '', amount: '' });
    };

    const handleChange = (e) => {
        setPatient({ ...patient, [e.target.name]: e.target.value });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-2xl shadow-xl"
        >
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Add New Patient</h3>
                <div className="bg-indigo-100 p-2 rounded-lg">
                    <Plus className="h-6 w-6 text-indigo-600" />
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            name="name"
                            value={patient.name}
                            onChange={handleChange}
                            className="pl-10 w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white/50"
                            placeholder="Full Name"
                            required
                        />
                    </div>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Patient Type</label>
                    <select
                        name="type"
                        value={patient.type}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white/50"
                    >
                        <option>Outpatient</option>
                        <option>Inpatient</option>
                        <option>Emergency</option>
                    </select>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email ID</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="email"
                            name="email"
                            value={patient.email}
                            onChange={handleChange}
                            className="pl-10 w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white/50"
                            placeholder="patient@email.com"
                            required
                        />
                    </div>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="date"
                            name="dob"
                            value={patient.dob}
                            onChange={handleChange}
                            className="pl-10 w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white/50"
                            required
                        />
                    </div>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prescribed Medicine</label>
                    <div className="relative">
                        <Pill className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            name="medicine"
                            value={patient.medicine}
                            onChange={handleChange}
                            className="pl-10 w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white/50"
                            placeholder="e.g. Paracetamol, Amoxicillin"
                            required
                        />
                    </div>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payable Amount ($)</label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="number"
                            name="amount"
                            value={patient.amount}
                            onChange={handleChange}
                            className="pl-10 w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white/50"
                            placeholder="0.00"
                            required
                        />
                    </div>
                </div>

                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Disease / Condition</label>
                    <div className="relative">
                        <Activity className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            name="disease"
                            value={patient.disease}
                            onChange={handleChange}
                            className="pl-10 w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white/50"
                            placeholder="Condition details"
                            required
                        />
                    </div>
                </div>

                <div className="col-span-2">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Plus className="h-5 w-5" />
                        Add Patient Record
                    </motion.button>
                </div>
            </form>
        </motion.div>
    );
};

export default PatientForm;
