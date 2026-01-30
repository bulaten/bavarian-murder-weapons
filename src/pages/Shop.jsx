import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { products } from '../data/products';
import { useNavigate } from 'react-router-dom';

const categories = ['All', 'Apparel', 'Accessories', 'Parts', 'Tuning'];

const Shop = () => {
    const [filter, setFilter] = useState('All');
    const navigate = useNavigate();

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <div className="min-h-screen bg-[var(--color-bmw-black)] pt-24 pb-20 px-4">
            <div className="container mx-auto">
                <header className="mb-12 text-center">
                    <motion.h1
                        className="text-5xl md:text-6xl font-black italic uppercase text-white mb-6"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-bmw-blue)] to-[var(--color-bmw-dark-blue)]">Armory</span>
                    </motion.h1>

                    {/* Filters */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 text-sm uppercase font-bold tracking-wider transition-all border-b-2 ${filter === cat
                                        ? 'text-[var(--color-bmw-blue)] border-[var(--color-bmw-blue)]'
                                        : 'text-gray-500 border-transparent hover:text-white'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </header>

                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence>
                        {filteredProducts.map((product) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative bg-[var(--color-bmw-dark-gray)] rounded-sm overflow-hidden border border-transparent hover:border-[var(--color-bmw-blue)] transition-colors"
                            >
                                <div className="aspect-square overflow-hidden bg-black" onClick={() => navigate(`/product/${product.id}`)}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100 cursor-pointer"
                                    />
                                </div>
                                <div className="p-4">
                                    <p className="text-xs text-[var(--color-bmw-blue)] uppercase font-bold mb-1">{product.category}</p>
                                    <h3 className="text-lg font-bold text-white mb-2 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>{product.name}</h3>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-300">${product.price.toFixed(2)}</span>
                                        <Button variant="outline" className="text-xs px-3 py-1" onClick={() => navigate(`/product/${product.id}`)}>View</Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Shop;
