import React from 'react';
import {motion} from 'framer-motion';
import image1 from '../assets/1.jpg';
import image2 from '../assets/2.jpg';
import image3 from '../assets/3.jpg';
import image4 from '../assets/4.jpg';
import image5 from '../assets/5.jpg';
import image6 from '../assets/6.jpg';
import image7 from '../assets/7.jpg';
import image8 from '../assets/8.jpg';

export default function GallerySection() {
    const images = [
        {
            src: image1,
            alt: "Espace détente",
            span: "col-span-2 row-span-2"
        },
        {
            src: image2,
            alt: "Produits naturels",
            span: "col-span-1 row-span-1"
        },
        {
            src: image3,
            alt: "Ambiance zen",
            span: "col-span-1 row-span-1"
        },
        {
            src: image4,
            alt: "Salle de massage",
            span: "col-span-1 row-span-1"
        },
        {
            src: image8,
            alt: "Relaxation",
            span: "col-span-1 row-span-1"
        },
        {
            src: image5,
            alt: "Jacuzzi",
            span: "col-span-2 row-span-1"
        },
        {
            src: image6,
            alt: "Décoration",
            span: "col-span-1 row-span-1"
        },
        {
            src: image7,
            alt: "Espace bien-être",
            span: "col-span-1 row-span-1"
        },

    ];

    return (
        <section className="py-24 md:py-32 bg-stone-900 overflow-x-hidden w-full">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
          <span className="text-[#C9A227] tracking-[0.3em] uppercase text-xs">
            Galerie
          </span>
                    <h2
                        className="text-4xl md:text-5xl font-light text-white mt-4"
                        style={{ fontFamily: 'Georgia, serif' }}
                    >
                        Notre univers
                    </h2>
                    <div className="w-16 h-px bg-[#7D8471] mx-auto mt-8" />
                </motion.div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`${image.span} overflow-hidden group cursor-pointer`}
                        >
                            <div className="relative w-full h-full min-h-[200px] md:min-h-[250px]">
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-sm tracking-widest uppercase">
                    {image.alt}
                  </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}