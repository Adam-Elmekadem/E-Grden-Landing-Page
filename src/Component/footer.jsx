import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const cpyrigthDate = new Date().getFullYear();
const CopyRightText = `© ${cpyrigthDate} E-Garden. All rights reserved.`;

export default function Footer() {
    return (
        <footer className="bg-gray-100 text-gray-800 py-8">
            <div className="container mx-auto px-4">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                    <div className="text-center sm:text-left mb-4 sm:mb-0">
                        <h3 className="text-lg font-semibold">{CopyRightText}</h3>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="flex items-center gap-2">
                            <FaPhone className="w-5 h-5 text-gray-800" />
                            <span className="text-sm">+212 6 18 98 10 78</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaEnvelope className="w-5 h-5 text-gray-800" />
                            <span className="text-sm">adamelmekadem61@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="w-5 h-5 text-gray-800" />
                            <span className="text-sm">Sidi Moussa, Salé, Morocco</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}