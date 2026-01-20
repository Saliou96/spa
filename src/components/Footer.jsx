import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-stone-900 text-white overflow-x-hidden w-full">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <h3
                            className="text-3xl font-light mb-4"
                            style={{ fontFamily: 'Georgia, serif' }}
                        >
                            Buddhatitude
                            <span className="text-[#C9A227] text-lg ml-2">SPA</span>
                        </h3>
                        <p className="text-stone-400 font-light leading-relaxed max-w-md">
                            Un sanctuaire dédié au bien-être et à la sérénité, où chaque moment
                            est une invitation à la détente et à l'harmonie intérieure.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm tracking-[0.2em] uppercase mb-6 text-[#C9A227]">
                            Liens rapides
                        </h4>
                        <ul className="space-y-3">
                            {['Accueil', 'Nos soins', 'Tarifs', 'Galerie', 'Contact'].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-stone-400 hover:text-white transition-colors font-light"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm tracking-[0.2em] uppercase mb-6 text-[#C9A227]">
                            Nos soins
                        </h4>
                        <ul className="space-y-3">
                            {['Massages', 'Soins visage', 'Rituels corps', 'Hammam', 'Bains'].map((service) => (
                                <li key={service}>
                                    <a
                                        href="#"
                                        className="text-stone-400 hover:text-white transition-colors font-light"
                                    >
                                        {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-stone-800">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-stone-500 text-sm font-light">
                            © 2026 Buddhatitude Spa. Tous droits réservés.
                        </p>
                        {/* <div className="flex gap-6">
                            <a href="#" className="text-stone-500 hover:text-white text-sm transition-colors">
                                Mentions légales
                            </a>
                            <a href="#" className="text-stone-500 hover:text-white text-sm transition-colors">
                                Politique de confidentialité
                            </a>
                        </div> */}
                    </div>
                </div>
            </div>
        </footer>
    );
}