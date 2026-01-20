import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Menu, Phone, X} from 'lucide-react';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Accueil', href: '#' },
        { label: 'Soins', href: '#services' },
        { label: 'Galerie', href: '#gallery' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 overflow-x-hidden w-full ${
                    isScrolled
                        ? 'bg-white/95 backdrop-blur-md shadow-sm'
                        : 'bg-transparent'
                }`}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <a
                            href="#"
                            className={`text-2xl font-light transition-colors ${
                                isScrolled ? 'text-stone-800' : 'text-white'
                            }`}
                            style={{ fontFamily: 'Georgia, serif' }}
                        >
                            Buddhatitude
                            <span className={`text-sm ml-1 ${isScrolled ? 'text-[#C9A227]' : 'text-amber-200'}`}>
                SPA
              </span>
                        </a>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-10">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={`text-sm tracking-wider uppercase transition-colors hover:text-[#C9A227] ${
                                        isScrolled ? 'text-stone-600' : 'text-white/90'
                                    }`}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        {/* CTA Button */}
                        <div className="hidden md:flex items-center gap-6">
                            <a
                                href="tel:+221338693389"
                                className={`flex items-center gap-2 text-sm transition-colors ${
                                    isScrolled ? 'text-stone-600 hover:text-[#C9A227]' : 'text-white/90 hover:text-white'
                                }`}
                            >
                                <Phone className="w-4 h-4" />
                                <span>33 869 33 89</span>
                            </a>
                            <a
                                href="#contact"
                                className={`px-6 py-2.5 text-xs tracking-widest uppercase transition-all ${
                                    isScrolled
                                        ? 'bg-stone-800 text-white hover:bg-[#7D8471]'
                                        : 'border border-white/50 text-white hover:bg-white hover:text-stone-800'
                                }`}
                            >
                                Réserver
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`md:hidden p-2 ${isScrolled ? 'text-stone-800' : 'text-white'}`}
                            aria-label="Menu"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-stone-900 pt-24 px-6 md:hidden"
                    >
                        <nav className="flex flex-col gap-6">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-2xl text-white font-light"
                                    style={{ fontFamily: 'Georgia, serif' }}
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="mt-8 pt-8 border-t border-white/20"
                            >
                                <a
                                    href="tel:+221338693389"
                                    className="flex items-center gap-3 text-white/80 mb-6"
                                >
                                    <Phone className="w-5 h-5" />
                                    <span>33 869 33 89</span>
                                </a>
                                <a
                                    href="#contact"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block w-full py-4 text-center bg-[#C9A227] text-stone-900 tracking-widest uppercase text-sm"
                                >
                                    Réserver maintenant
                                </a>
                            </motion.div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}