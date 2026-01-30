import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Settings, Zap, Gauge, PenTool } from 'lucide-react';
import tuningTurbo from '../assets/tuning_turbo.png';

const services = [
    {
        icon: <Zap size={40} />,
        title: 'ECU Tuning',
        description: 'Unlock the hidden potential of your engine with our custom maps. Optimized for power, torque, and efficiency.',
        price: 'From $599'
    },
    {
        icon: <Settings size={40} />,
        title: 'Performance Hardware',
        description: 'Installation of intakes, downpipes, exhausts, and intercoolers. We use only top-tier brands.',
        price: 'Custom Quote'
    },
    {
        icon: <Gauge size={40} />,
        title: 'Diagnostics & Coding',
        description: 'Advanced BMW diagnostics and feature coding (CarPlay, Video in Motion, etc.).',
        price: 'From $150'
    },
    {
        icon: <PenTool size={40} />,
        title: 'Suspension & Aesthetics',
        description: 'Coilovers, lowering springs, wheel alignment, and body kit installation.',
        price: 'Custom Quote'
    }
];

const Tuning = () => {
    return (
        <div className="min-h-screen bg-[var(--color-bmw-black)] pt-24 pb-20 px-4 relative overflow-hidden">
            {/* Background Graphic */}
            <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-20 pointer-events-none">
                <img src={tuningTurbo} alt="Turbo" className="w-full h-full object-cover mix-blend-screen mask-image-gradient" style={{ maskImage: 'linear-gradient(to left, black, transparent)' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bmw-black)] to-transparent"></div>
            </div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black italic uppercase text-white mb-6">
                        Engineering <span className="text-[var(--color-bmw-red)]">Violence</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        San Diego's premier BMW performance center. We build street monsters and track weapons.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative bg-[#111]/80 backdrop-blur-sm p-8 border border-gray-800 hover:border-[var(--color-bmw-gold)] transition-all group rounded-sm overflow-hidden"
                        >
                            {/* SVG Background decoration */}
                            <svg className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity" viewBox="0 0 100 100">
                                <circle cx="100" cy="0" r="80" stroke="white" strokeWidth="2" fill="none" />
                                <circle cx="100" cy="0" r="60" stroke="white" strokeWidth="1" fill="none" />
                            </svg>

                            <div className="text-[var(--color-bmw-red)] mb-6 group-hover:scale-110 transition-transform origin-left relative z-10">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4 uppercase italic relative z-10">{service.title}</h3>
                            <p className="text-gray-400 mb-6 relative z-10">{service.description}</p>
                            <div className="flex justify-between items-center border-t border-gray-800 pt-4 relative z-10">
                                <span className="text-white font-bold">{service.price}</span>
                                <Button variant="outline" className="text-sm group-hover:bg-[var(--color-bmw-gold)] group-hover:text-black group-hover:border-[var(--color-bmw-gold)]">Book Now</Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tuning;
