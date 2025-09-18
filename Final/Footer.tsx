"use client";
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 py-8">
            <div className="container mx-auto px-6 text-center">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="#" aria-label="Facebook" className="text-2xl hover:text-blue-500 transition-colors"><i className="fab fa-facebook-f"></i></a>
                    <a href="#" aria-label="Instagram" className="text-2xl hover:text-pink-500 transition-colors"><i className="fab fa-instagram"></i></a>
                    <a href="#" aria-label="Twitter" className="text-2xl hover:text-blue-400 transition-colors"><i className="fab fa-twitter"></i></a>
                </div>
                <div className="my-4">
                    <a href="#impressum" className="hover:underline mx-2">Impressum</a> |
                    <a href="#datenschutz" className="hover:underline mx-2">Datenschutz</a>
                </div>
                <p>&copy; {new Date().getFullYear()} JGV "Einigkeit" Kripp. Alle Rechte vorbehalten. <span className="text-xs text-gray-600 ml-2">v3.1.0</span></p>
            </div>
        </footer>
    );
};

export default Footer;
