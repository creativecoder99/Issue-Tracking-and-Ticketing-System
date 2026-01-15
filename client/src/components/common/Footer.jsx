import React from 'react';
import { Github, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full py-6 mt-auto text-center text-sm text-secondary" style={{ marginTop: '2rem', padding: '1.5rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(5px)' }}>
            <p className="mb-2 font-medium">Created by Anurag Mohanty</p>
            <div className="flex justify-center gap-4">
                <a href="https://www.linkedin.com/in/anurag-mohanty" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" title="LinkedIn">
                    <Linkedin size={20} />
                </a>
                <a href="https://github.com/creativecoder99" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" title="GitHub">
                    <Github size={20} />
                </a>
                <a href="https://www.instagram.com/_.annuraag?igsh=azJibGhjNGVmYzhu" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" title="Instagram">
                    <Instagram size={20} />
                </a>
            </div>
        </footer>
    );
};

export default Footer;
