import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <div className="flex items-center space-x-2 mb-6">
                            <Heart className="h-6 w-6 text-red-500 fill-current" />
                            <span className="text-xl font-bold">MediCare</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Providing world-class healthcare services with a touch of compassion and advanced technology.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Our Doctors</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Appointments</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Services</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li>Cardiology</li>
                            <li>Neurology</li>
                            <li>Pediatrics</li>
                            <li>Emergency Care</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-center gap-3">
                                <Phone className="h-4 w-4" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-4 w-4" />
                                <span>contact@medicare.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin className="h-4 w-4" />
                                <span>123 Medical Center Dr, NY</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; 2024 MediCare Hospital Management. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
