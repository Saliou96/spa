import React from 'react';
import {motion} from 'framer-motion';
import {Heart, Leaf, Sparkles} from 'lucide-react';

export default function AboutSection() {
    const values = [
        {
            icon: Leaf,
            title: "Naturel",
            description: "Des produits bio et naturels sélectionnés avec soin"
        },
        {
            icon: Heart,
            title: "Bien-être",
            description: "Une approche holistique du corps et de l'esprit"
        },
        {
            icon: Sparkles,
            title: "Excellence",
            description: "Des praticiens experts et passionnés"
        }
    ];

    return (
        <section className="py-24 md:py-32 bg-[#F5F1EB] overflow-x-hidden w-full">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
                                alt="Ambiance spa"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-[#C9A227]/30 -z-10" />
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#7D8471]/10 -z-10" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
            <span className="text-[#7D8471] tracking-[0.3em] uppercase text-xs">
              Notre philosophie
            </span>
                        <h2
                            className="text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-8 leading-tight"
                            style={{ fontFamily: 'Georgia, serif' }}
                        >
                            L'art du bien-être <br/>
                            <span className="text-[#C9A227]">depuis 2010</span>
                        </h2>
                        <p className="text-stone-600 leading-relaxed mb-8 text-lg font-light">
                            Chez Buddhatitude Spa, nous croyons que le véritable luxe réside dans
                            les moments de pure tranquillité. Notre sanctuaire a été conçu pour
                            vous offrir une parenthèse enchantée, où chaque détail est pensé pour
                            votre sérénité.
                        </p>
                        <p className="text-stone-500 leading-relaxed mb-12 font-light">
                            Inspirés par les traditions ancestrales asiatiques et les innovations
                            contemporaines, nos soins sont une invitation au voyage intérieur.
                        </p>

                        {/* Values */}
                        <div className="grid sm:grid-cols-3 gap-8">
                            {values.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center border border-[#7D8471]/30 rounded-full">
                                        <value.icon className="w-5 h-5 text-[#7D8471]" />
                                    </div>
                                    <h3 className="text-stone-800 font-medium mb-2">{value.title}</h3>
                                    <p className="text-stone-500 text-sm font-light">{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}