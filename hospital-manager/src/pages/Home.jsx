import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PatientForm from '../components/PatientForm';
import PatientList from '../components/PatientList';
import Footer from '../components/Footer';
import PatientDetailModal from '../components/PatientDetailModal';

const Home = ({ patients, addPatient }) => {
    const [selectedPatient, setSelectedPatient] = useState(null);

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Header />
            <main>
                <Hero />

                <div className="container mx-auto px-4 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2">
                            <PatientForm onAddPatient={addPatient} />
                        </div>
                        <div className="lg:col-span-1 h-full min-h-[500px]">
                            <PatientList patients={patients} onPatientClick={setSelectedPatient} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />

            <PatientDetailModal
                patient={selectedPatient}
                onClose={() => setSelectedPatient(null)}
            />
        </div>
    );
};

export default Home;
