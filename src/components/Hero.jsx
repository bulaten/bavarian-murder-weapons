import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Button from './Button';
import heroBg from '../assets/hero_bg.png';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative w-full h-screen overflow-hidden bg-[var(--color-bmw-black)] flex items-center justify-center">
            {/* Background Parallax Image */}
            <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
                <img src={heroBg} alt="BMW M4" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bmw-black)] via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bmw-black)]/30 to-transparent"></div>
            </motion.div>

            {/* Subtle Animated Grid/Scanlines Overlay */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>

            {/* Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-bmw-blue)] opacity-20 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.h1
                    className="text-5xl md:text-7xl font-black italic tracking-tighter text-white mb-6 uppercase leading-tight"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    BMW CULTURE DRIVEN BY
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-bmw-gold)] via-[var(--color-bmw-red)] to-[var(--color-bmw-black)]">PASSION, STYLE & COMMUNITY</span>
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto font-light tracking-wide"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    The ultimate destination for classic and modified builds. Merch as an extension of the lifestyle.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-6 justify-center"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                >
                    <Button variant="primary" onClick={() => window.location.href = '/shop'} className="text-lg px-8 py-4">Shop Merch</Button>
                    <Button variant="outline" onClick={() => window.location.href = '/tuning'} className="text-lg px-8 py-4">Tuning Labs</Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to Explore</span>
                <motion.div
                    className="w-[1px] h-16 bg-gradient-to-b from-white via-[var(--color-bmw-blue)] to-transparent"
                    animate={{ height: ["0%", "100%", "0%"], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>
        </section>
    );
};

export default Hero;
