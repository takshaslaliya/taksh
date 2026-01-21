import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white py-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} Taksh Asalaliya. All rights reserved.
                </p>
                <div className="flex gap-6 text-sm text-gray-500">
                    <span className="hover:text-gray-900 cursor-pointer transition-colors">Web Development</span>
                    <span className="hover:text-gray-900 cursor-pointer transition-colors">AI & ML</span>
                    <span className="hover:text-gray-900 cursor-pointer transition-colors">Automation</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
