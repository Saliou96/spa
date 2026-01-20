import React from 'react';
import {motion} from 'framer-motion';
import {Clock, Facebook, Instagram, Mail, MapPin, Phone} from 'lucide-react';

export default function ContactSection() {
    const contactInfo = [
        {
            icon: MapPin,
            title: "Adresse",
            content: "Sea Plaza\nDakar"
        },
        {
            icon: Phone,
            title: "Téléphone",
            content: "33 869 33 89"
        },
        {
            icon: Mail,
            title: "Email",
            content: "contact@buddhatitude-spa.fr"
        },
        {
            icon: Clock,
            title: "Horaires",
            content: "Ouvert tous les jours\nde 10h à 22h"
        }
    ];

    return (
        <section id="contact" className="py-24 md:py-32 bg-white overflow-x-hidden w-full">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
            <span className="text-[#7D8471] tracking-[0.3em] uppercase text-xs">
              Contact
            </span>
                        <h2
                            className="text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-8"
                            style={{ fontFamily: 'Georgia, serif' }}
                        >
                            Réservez votre <br/>
                            <span className="text-[#C9A227]">moment de paix</span>
                        </h2>
                        <p className="text-stone-500 font-light leading-relaxed mb-12">
                            Notre équipe est à votre disposition pour vous conseiller et vous
                            accompagner dans le choix de vos soins. N'hésitez pas à nous contacter.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8">
                            {contactInfo.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="w-10 h-10 flex items-center justify-center bg-[#F5F1EB] flex-shrink-0">
                                        <item.icon className="w-4 h-4 text-[#7D8471]" />
                                    </div>
                                    <div>
                                        <h3 className="text-stone-800 font-medium mb-1">{item.title}</h3>
                                        <p className="text-stone-500 text-sm whitespace-pre-line">{item.content}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Map */}
                        <div className="mt-12">
                            <h3 className="text-stone-800 font-medium mb-4">Notre localisation</h3>
                            <div className="w-full h-64 md:h-80 overflow-hidden rounded-sm">
                                <iframe
                                    src="https://www.google.com/maps?q=buddhattitude+spa&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Localisation Buddhattitude SPA"
                                />
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4 mt-12">
                            <a
                                href="https://www.instagram.com/buddhattitudespadakar/?hl=fr"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 flex items-center justify-center border border-stone-200 hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href="https://www.facebook.com/people/Buddhattitude-Spa-Dakar/100063863010515/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 flex items-center justify-center border border-stone-200 hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-[#F5F1EB] p-8 md:p-12"
                    >
                        <h3
                            className="text-2xl text-stone-800 mb-8"
                            style={{ fontFamily: 'Georgia, serif' }}
                        >
                            Demande de réservation
                        </h3>

                        <form className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-stone-600 text-sm mb-2">Prénom</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-white border-0 focus:ring-2 focus:ring-[#C9A227]/30 outline-none transition-all"
                                        placeholder="Votre prénom"
                                    />
                                </div>
                                <div>
                                    <label className="block text-stone-600 text-sm mb-2">Nom</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-white border-0 focus:ring-2 focus:ring-[#C9A227]/30 outline-none transition-all"
                                        placeholder="Votre nom"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-stone-600 text-sm mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 bg-white border-0 focus:ring-2 focus:ring-[#C9A227]/30 outline-none transition-all"
                                    placeholder="votre@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-stone-600 text-sm mb-2">Téléphone</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 bg-white border-0 focus:ring-2 focus:ring-[#C9A227]/30 outline-none transition-all"
                                    
                                />
                            </div>

                            <div>
                                <label className="block text-stone-600 text-sm mb-2">Soin souhaité</label>
                                <select className="w-full px-4 py-3 bg-white border-0 focus:ring-2 focus:ring-[#C9A227]/30 outline-none transition-all text-stone-600">
                                    <option value="">Sélectionnez un soin</option>
                                    <option value="massage">Massage</option>
                                    <option value="visage">Soin du visage</option>
                                    <option value="corps">Rituel corps</option>
                                    <option value="hammam">Bains & Hammam</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-stone-600 text-sm mb-2">Message</label>
                                <textarea
                                    rows={4}
                                    className="w-full px-4 py-3 bg-white border-0 focus:ring-2 focus:ring-[#C9A227]/30 outline-none transition-all resize-none"
                                    placeholder="Précisez vos souhaits..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-stone-800 text-white hover:bg-[#7D8471] transition-colors
                           tracking-widest uppercase text-sm"
                            >
                                Envoyer ma demande
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}