import React, {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ChevronLeft, ChevronRight, Quote, Star} from 'lucide-react';

export default function TestimonialsSection() {
    const [current, setCurrent] = useState(0);

    const testimonials = [
        {
            name: "Sophie M.",
            role: "Cliente fidèle",
            content: "Un havre de paix au cœur de la ville. Chaque visite chez Buddhatitude est une véritable parenthèse de bonheur. Les massages sont divins et le personnel d'une gentillesse rare.",
            rating: 5
        },
        {
            name: "Jean-Pierre L.",
            role: "Nouveau client",
            content: "J'étais sceptique au début, mais dès la première séance, j'ai été conquis. L'ambiance, les soins, tout est pensé pour votre bien-être. Je recommande vivement !",
            rating: 5
        },
        {
            name: "Marie D.",
            role: "Cliente régulière",
            content: "Le hammam et les rituels orientaux sont exceptionnels. On se sent transporté ailleurs. Merci à toute l'équipe pour cette expérience inoubliable.",
            rating: 5
        }
    ];

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-24 md:py-32 bg-[#F5F1EB] overflow-x-hidden w-full">
            <div className="max-w-4xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
          <span className="text-[#7D8471] tracking-[0.3em] uppercase text-xs">
            Témoignages
          </span>
                    <h2
                        className="text-4xl md:text-5xl font-light text-stone-800 mt-4"
                        style={{ fontFamily: 'Georgia, serif' }}
                    >
                        Ce qu'ils disent
                    </h2>
                    <div className="w-16 h-px bg-[#C9A227] mx-auto mt-8" />
                </motion.div>

                {/* Testimonial Carousel */}
                <div className="relative">
                    <Quote className="w-16 h-16 text-[#C9A227]/20 mx-auto mb-8" />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="text-center"
                        >
                            {/* Stars */}
                            <div className="flex justify-center gap-1 mb-8">
                                {[...Array(testimonials[current].rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-[#C9A227] text-[#C9A227]" />
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote
                                className="text-xl md:text-2xl text-stone-700 font-light leading-relaxed mb-10"
                                style={{ fontFamily: 'Georgia, serif' }}
                            >
                                "{testimonials[current].content}"
                            </blockquote>

                            {/* Author */}
                            <div>
                                <p className="text-stone-800 font-medium">{testimonials[current].name}</p>
                                <p className="text-stone-500 text-sm mt-1">{testimonials[current].role}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex justify-center items-center gap-6 mt-12">
                        <button
                            onClick={prev}
                            className="w-12 h-12 flex items-center justify-center border border-stone-300 hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                            aria-label="Précédent"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrent(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${
                                        index === current ? 'bg-[#C9A227] w-6' : 'bg-stone-300'
                                    }`}
                                    aria-label={`Témoignage ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-12 h-12 flex items-center justify-center border border-stone-300 hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                            aria-label="Suivant"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}