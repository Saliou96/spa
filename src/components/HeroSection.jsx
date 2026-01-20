import React from 'react';
import {motion} from 'framer-motion';
import {ChevronDown} from 'lucide-react';
import heroImage from '../assets/hero.jpg';

export default function HeroSection() {
    return (
        <section className="relative h-screen w-full overflow-hidden overflow-x-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                // backgroundImage: 'url(https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1920&q=80)',

                    backgroundImage: `url(${heroImage})`,
                    
                    // maxWidth: '1920px',
                    // imageRendering: 'high-quality',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-6"
                >
          <span className="text-amber-200/95 tracking-[0.4em] uppercase text-xs md:text-sm font-light drop-shadow-lg">
            Bienvenue chez
          </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-wide mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                    style={{ fontFamily: 'Georgia, serif', textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 4px 16px rgba(0,0,0,0.7)' }}
                >
                    Buddhatitude
                    <span className="block text-3xl md:text-4xl lg:text-5xl mt-2 tracking-[0.3em] text-amber-100/95" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 4px 16px rgba(0,0,0,0.7)' }}>
            SPA
          </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    className="text-white/95 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                    style={{ textShadow: '0 2px 6px rgba(0,0,0,0.9)' }}
                >
                    Un sanctuaire de paix où le corps et l'esprit retrouvent leur harmonie
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                    className="mt-12"
                >
                    <a
                        href="#services"
                        className="group inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white
                       hover:bg-white hover:text-stone-800 transition-all duration-500
                       tracking-widest uppercase text-xs"
                    >
                        Découvrir nos soins
                    </a>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ChevronDown className="w-6 h-6 text-white/90 drop-shadow-lg" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}