import React from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Clock, Coins, Sparkles, X} from 'lucide-react';

export default function ServiceModal({ service, isOpen, onClose }) {
    if (!service) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        {/* Close Button - Outside modal */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center
                         bg-white hover:bg-stone-100 transition-colors z-60 pointer-events-auto rounded-sm shadow-lg"
                            aria-label="Fermer"
                        >
                            <X className="w-5 h-5 text-stone-600" />
                        </button>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto pointer-events-auto rounded-none"
                            onClick={(e) => e.stopPropagation()}
                        >

                            {/* Image */}
                            <div className="relative h-64 md:h-80 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                {/* Title Overlay */}
                                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-amber-200/80 tracking-[0.3em] uppercase text-xs">
                    {service.subtitle}
                  </span>
                                    <h2
                                        className="text-3xl md:text-4xl font-light text-white mt-2"
                                        style={{ fontFamily: 'Georgia, serif' }}
                                    >
                                        {service.title}
                                    </h2>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 md:p-12">
                                {/* Price & Duration */}
                                <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-stone-200">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 flex items-center justify-center bg-[#F5F1EB]">
                                            <Coins className="w-5 h-5 text-[#C9A227]" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-stone-500 uppercase tracking-wide">Tarif</p>
                                            <p className="text-lg font-medium text-stone-800">{service.priceRange}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 flex items-center justify-center bg-[#F5F1EB]">
                                            <Clock className="w-5 h-5 text-[#7D8471]" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-stone-500 uppercase tracking-wide">Durée</p>
                                            <p className="text-lg font-medium text-stone-800">{service.duration}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="mb-8">
                                    <h3 className="text-xl font-medium text-stone-800 mb-4 flex items-center gap-2">
                                        <Sparkles className="w-5 h-5 text-[#C9A227]" />
                                        Description
                                    </h3>
                                    <p className="text-stone-600 leading-relaxed font-light">
                                        {service.fullDescription}
                                    </p>
                                </div>

                                {/* Treatments */}
                                {service.treatments && (
                                    <div className="mb-8">
                                        <h3 className="text-xl font-medium text-stone-800 mb-4">
                                            Nos formules
                                        </h3>
                                        <div className="space-y-4">
                                            {service.treatments.map((treatment, index) => (
                                                <div
                                                    key={index}
                                                    className="flex justify-between items-start gap-4 p-4 bg-[#F5F1EB] hover:bg-[#EAE5DC] transition-colors"
                                                >
                                                    <div className="flex-1">
                                                        <h4 className="font-medium text-stone-800 mb-1">{treatment.name}</h4>
                                                        <p className="text-sm text-stone-500">{treatment.duration}</p>
                                                    </div>
                                                    <span className="text-lg font-medium text-[#C9A227] whitespace-nowrap">
                            {typeof treatment.price === 'number' 
                                ? new Intl.NumberFormat('fr-FR', { style: 'decimal', maximumFractionDigits: 0 }).format(treatment.price) + ' FCFA'
                                : treatment.price + ' FCFA'}
                          </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Benefits */}
                                {service.benefits && (
                                    <div className="mb-8">
                                        <h3 className="text-xl font-medium text-stone-800 mb-4">
                                            Bienfaits
                                        </h3>
                                        <ul className="grid sm:grid-cols-2 gap-3">
                                            {service.benefits.map((benefit, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-start gap-2 text-stone-600"
                                                >
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#7D8471] mt-2 flex-shrink-0" />
                                                    <span className="font-light">{benefit}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* CTA */}
                                <div className="pt-6">
                                    <a
                                        href="#contact"
                                        onClick={onClose}
                                        className="block w-full py-4 text-center bg-stone-800 text-white
                             hover:bg-[#7D8471] transition-colors tracking-widest uppercase text-sm"
                                    >
                                        Réserver ce soin
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}