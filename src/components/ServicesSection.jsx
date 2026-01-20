import React, {useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowRight} from 'lucide-react';
import ServiceModal from './ServiceModal';

export default function ServicesSection() {
    const [selectedService, setSelectedService] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const services = [
        {
            title: "Massages",
            subtitle: "Relaxation profonde",
            description: "Du massage suédois au shiatsu, nos experts adaptent chaque soin à vos besoins.",
            image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80",
            price: "À partir de 59 000 FCFA",
            priceRange: "59 000 - 98 500 FCFA",
            duration: "60 à 90 min",
            fullDescription: "Nos massages thérapeutiques et relaxants sont conçus pour libérer les tensions musculaires, améliorer la circulation sanguine et procurer une profonde relaxation. Chaque massage est personnalisé selon vos besoins et préférences, utilisant des huiles essentielles bio soigneusement sélectionnées.",
            treatments: [
                { name: "Massage Suédois", duration: "60 min", price: 59000 },
                { name: "Massage Deep Tissue", duration: "75 min", price: 72000 },
                { name: "Massage aux Pierres Chaudes", duration: "90 min", price: 88500 },
                { name: "Massage Shiatsu", duration: "60 min", price: 62500 },
                { name: "Massage Ayurvédique", duration: "90 min", price: 98500 }
            ],
            benefits: [
                "Soulage les tensions musculaires",
                "Améliore la circulation sanguine",
                "Réduit le stress et l'anxiété",
                "Améliore la qualité du sommeil",
                "Renforce le système immunitaire",
                "Favorise l'élimination des toxines"
            ]
        },
        {
            title: "Soins du visage",
            subtitle: "Éclat & jeunesse",
            description: "Des rituels sur-mesure pour révéler la beauté naturelle de votre peau.",
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
            price: "À partir de 49 000 FCFA",
            priceRange: "49 000 - 92 000 FCFA",
            duration: "45 à 90 min",
            fullDescription: "Nos soins du visage sont élaborés avec des produits bio et naturels de haute qualité. Chaque soin débute par un diagnostic personnalisé pour déterminer les besoins spécifiques de votre peau et vous offrir un traitement parfaitement adapté.",
            treatments: [
                { name: "Soin Hydratation Intense", duration: "60 min", price: 49000 },
                { name: "Soin Anti-Âge Premium", duration: "75 min", price: 72000 },
                { name: "Soin Éclat & Détox", duration: "60 min", price: 56000 },
                { name: "Soin Purifiant", duration: "45 min", price: 46000 },
                { name: "Soin Signature Buddhatitude", duration: "90 min", price: 92000 }
            ],
            benefits: [
                "Hydrate en profondeur",
                "Réduit les signes de l'âge",
                "Uniformise le teint",
                "Resserre les pores",
                "Stimule la production de collagène",
                "Effet lifting immédiat"
            ]
        },
        {
            title: "Rituels corps",
            subtitle: "Harmonie totale",
            description: "Gommages, enveloppements et soins signature pour une peau sublimée.",
            image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
            price: "À partir de 72 000 FCFA",
            priceRange: "72 000 - 131 000 FCFA",
            duration: "90 à 120 min",
            fullDescription: "Nos rituels corps sont de véritables voyages sensoriels combinant gommages, enveloppements et massages. Ces soins complets redonnent douceur et éclat à votre peau tout en procurant une détente absolue.",
            treatments: [
                { name: "Rituel Oriental", duration: "90 min", price: 72000 },
                { name: "Rituel Détox & Minceur", duration: "90 min", price: 82000 },
                { name: "Rituel Fleur de Cerisier", duration: "120 min", price: 111500 },
                { name: "Rituel des Îles", duration: "120 min", price: 108000 },
                { name: "Rituel Impérial", duration: "150 min", price: 131000 }
            ],
            benefits: [
                "Exfolie et régénère la peau",
                "Améliore la fermeté cutanée",
                "Favorise le drainage lymphatique",
                "Nourrit intensément",
                "Élimine les cellules mortes",
                "Procure une sensation de légèreté"
            ]
        },
        {
            title: "Bains & Hammam",
            subtitle: "Purification",
            description: "Un voyage sensoriel dans nos espaces de détente orientaux.",
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80",
            price: "À partir de 30 000 FCFA",
            priceRange: "30 000 - 62 500 FCFA",
            duration: "60 à 120 min",
            fullDescription: "Découvrez l'art ancestral du hammam et des bains thérapeutiques. Nos espaces inspirés des traditions orientales vous invitent à un voyage purificateur où chaleur et vapeur libèrent le corps et l'esprit.",
            treatments: [
                { name: "Accès Hammam", duration: "60 min", price: 30000 },
                { name: "Hammam + Gommage", duration: "90 min", price: 49000 },
                { name: "Rituel Hammam Complet", duration: "120 min", price: 62500 },
                { name: "Bain Japonais", duration: "45 min", price: 36000 },
                { name: "Bain aux Huiles Essentielles", duration: "60 min", price: 42500 }
            ],
            benefits: [
                "Purifie la peau en profondeur",
                "Élimine les toxines",
                "Améliore la circulation",
                "Détend les muscles",
                "Clarifie les voies respiratoires",
                "Apaise le mental"
            ]
        }
    ];

    const handleServiceClick = (service) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedService(null), 300);
    };

    return (
        <section id="services" className="py-24 md:py-32 bg-white overflow-x-hidden w-full">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
          <span className="text-[#7D8471] tracking-[0.3em] uppercase text-xs">
            Nos prestations
          </span>
                    <h2
                        className="text-4xl md:text-5xl font-light text-stone-800 mt-4"
                        style={{ fontFamily: 'Georgia, serif' }}
                    >
                        Soins & Rituels
                    </h2>
                    <div className="w-16 h-px bg-[#C9A227] mx-auto mt-8" />
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {services.map((service, index) => (
                        <motion.article
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group cursor-pointer"
                            onClick={() => handleServiceClick(service)}
                        >
                            <div className="relative overflow-hidden mb-6">
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />

                                {/* Price tag */}
                                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2">
                                    <span className="text-stone-800 text-sm font-medium">{service.price}</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                <span className="text-[#C9A227] text-xs tracking-[0.2em] uppercase">
                  {service.subtitle}
                </span>
                                <h3
                                    className="text-2xl text-stone-800 font-light group-hover:text-[#7D8471] transition-colors"
                                    style={{ fontFamily: 'Georgia, serif' }}
                                >
                                    {service.title}
                                </h3>
                                <p className="text-stone-500 font-light leading-relaxed">
                                    {service.description}
                                </p>
                                <div className="flex items-center gap-2 text-stone-800 group-hover:text-[#C9A227] transition-colors pt-2">
                                    <span className="text-sm tracking-wider uppercase">Découvrir</span>
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            {/* Service Modal */}
            <ServiceModal
                service={selectedService}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </section>
    );
}