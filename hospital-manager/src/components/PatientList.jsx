import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, User, ChevronRight } from 'lucide-react';

const PatientList = ({ patients, onPatientClick }) => {
    return (
        <div className="glass rounded-2xl shadow-xl p-6 h-full flex flex-col">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-indigo-600" />
                Patient History
            </h3>

            <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {patients.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">
                        <User className="h-12 w-12 mx-auto mb-2 opacity-20" />
                        <p>No patients added yet</p>
                    </div>
                ) : (
                    <AnimatePresence>
                        {patients.map((patient) => (
                            <motion.div
                                key={patient.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                onClick={() => onPatientClick(patient)}
                                className="group bg-white/50 hover:bg-white p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
                            >
                                <div className="absolute inset-y-0 left-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{patient.name}</h4>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${patient.type === 'Emergency' ? 'bg-red-100 text-red-600' :
                                            patient.type === 'Inpatient' ? 'bg-blue-100 text-blue-600' :
                                                'bg-green-100 text-green-600'
                                        }`}>
                                        {patient.type}
                                    </span>
                                </div>

                                <div className="flex justify-between items-end">
                                    <div className="text-xs text-gray-500">
                                        <p className="font-medium text-gray-600">{patient.disease}</p>
                                        <p className="mt-1">{patient.date}</p>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-indigo-500 transition-colors transform group-hover:translate-x-1" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
};

export default PatientList;
