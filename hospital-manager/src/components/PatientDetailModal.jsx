import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Calendar, Mail, Pill, Activity, FileText } from 'lucide-react';

const PatientDetailModal = ({ patient, onClose }) => {
    if (!patient) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
                >
                    <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-cyan-500">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>
                        <div className="absolute -bottom-12 left-8">
                            <div className="h-24 w-24 rounded-full bg-white p-1 shadow-lg">
                                <div className="h-full w-full rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-3xl font-bold">
                                    {patient.name.charAt(0)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-16 px-8 pb-8">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">{patient.name}</h2>
                                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${patient.type === 'Emergency' ? 'bg-red-100 text-red-700' :
                                        patient.type === 'Inpatient' ? 'bg-blue-100 text-blue-700' :
                                            'bg-green-100 text-green-700'
                                    }`}>
                                    {patient.type}
                                </span>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500">Patient ID</p>
                                <p className="font-mono font-bold text-gray-700">#{patient.id}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Mail className="h-5 w-5 text-indigo-500" />
                                    <span>{patient.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Calendar className="h-5 w-5 text-indigo-500" />
                                    <span>Born: {patient.dob}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Activity className="h-5 w-5 text-indigo-500" />
                                    <span className="font-medium">Condition: {patient.disease || 'Not specified'}</span>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                    <Pill className="h-4 w-4 text-indigo-500" />
                                    Prescribed Medication
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {patient.medicine || 'No medication prescribed.'}
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <FileText className="h-4 w-4 text-indigo-500" />
                                Medical Notes
                            </h4>
                            <p className="text-gray-500 text-sm italic">
                                Patient admitted on {patient.date}. Regular checkups recommended.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default PatientDetailModal;
