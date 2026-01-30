import { motion } from 'framer-motion';
import Button from '../components/Button';

const About = () => {
    return (
        <div className="min-h-screen bg-[var(--color-bmw-black)] pt-24 pb-20 px-4">
            <div className="container mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black italic uppercase text-white mb-6">
                        Our <span className="text-[var(--color-bmw-blue)]">Legacy</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Driven by passion, fueled by adrenaline. We are Bavarian Murder Weapons.
                    </p>
                </motion.div>

                {/* Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="aspect-video bg-[#111] border-l-4 border-[var(--color-bmw-blue)] flex items-center justify-center">
                            <span className="text-gray-500 font-bold">Garage Activity / Build Process Image</span>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-white mb-4 uppercase italic">From The Screen to The Street</h2>
                        <p className="text-gray-400 mb-4 leading-relaxed">
                            What started as a small group of enthusiasts in San Diego has grown into a premier destination for BMW lifestyle and performance.
                            We wanted to create a brand that represents the aggressive, precision-engineered spirit of M cars.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            "Bavarian Murder Weapons" is a tongue-in-check nod to the aggressive styling and performance of these machines.
                            We don't condone violence, unless it's murdering tires on a track day.
                        </p>
                    </motion.div>
                </div>

                {/* Team/Philosophy */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {['Precision', 'Performance', 'Passion'].map((item, i) => (
                        <motion.div
                            key={item}
                            className="bg-[#111] p-8 text-center border-t-2 border-[var(--color-bmw-red)]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <h3 className="text-2xl font-bold text-white mb-2 uppercase">{item}</h3>
                            <p className="text-gray-500 text-sm">We don't cut corners. Every part, every design, every tune is tested to ensure it meets our high standards.</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-6 uppercase">Join the Movement</h2>
                    <Button onClick={() => window.location.href = '/shop'}>Shop Collection</Button>
                </div>
            </div>
        </div>
    );
};

export default About;
