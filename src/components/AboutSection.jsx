import { motion } from 'framer-motion';

const AboutSection = () => {
    return (
        <section className="py-24 px-4 bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5"
                style={{ backgroundImage: 'radial-gradient(circle, var(--color-bmw-gold) 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
            </div>

            <div className="container mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
                <motion.div
                    className="w-full md:w-1/2 relative"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="relative aspect-video rounded-sm overflow-hidden border-l-4 border-[var(--color-bmw-gold)] shadow-2xl shadow-[var(--color-bmw-gold)]/10">
                        <img src="/src/assets/about_garage.png" alt="Garage" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                    </div>

                    {/* Animated decorative box */}
                    <motion.div
                        className="absolute -bottom-6 -right-6 w-24 h-24 border-2 border-[var(--color-bmw-red)] z-[-1]"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                </motion.div>

                <motion.div
                    className="w-full md:w-1/2"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-8 leading-tight">
                        Born in <span className="text-[var(--color-bmw-gold)]">San Diego</span>
                        <br />
                        Forged in <span className="text-[var(--color-bmw-red)]">Germany</span>
                    </h2>
                    <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                        Bavarian Murder Weapons isn't just a brand; it's a statement. Located in the heart of San Diego,
                        we specialize in bringing out the true potential of your BMW. From aesthetics to performance tuning,
                        we live and breathe the Bavarian spirit.
                    </p>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                        Our mission is simple: to provide the highest quality parts and merchandise for those who believe
                        that driving is an art form.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;
