import { motion } from 'framer-motion';
import Button from './Button';
import { products } from '../data/products';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            className="group relative bg-[#0a0a0a] rounded-sm overflow-hidden border border-white/5 hover:border-[var(--color-bmw-gold)] transition-all duration-300 shadow-lg hover:shadow-[var(--color-bmw-gold)]/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className="aspect-square overflow-hidden bg-white/5 relative" onClick={() => navigate(`/product/${product.id}`)}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out cursor-pointer"
                />
                {/* Banner if New */}
                {product.isNew && (
                    <div className="absolute top-2 left-2 bg-[var(--color-bmw-red)] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">New Drop</div>
                )}
            </div>
            <div className="p-5">
                <p className="text-xs text-[var(--color-bmw-red)] uppercase font-bold mb-1 tracking-wider opacity-80">{product.category}</p>
                <h3 className="text-lg font-bold text-white mb-2 cursor-pointer hover:text-[var(--color-bmw-gold)] transition-colors leading-tight" onClick={() => navigate(`/product/${product.id}`)}>{product.name}</h3>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-white font-mono font-bold tracking-tight">${product.price.toFixed(2)}</span>
                    <Button variant="outline" className="text-xs px-4 py-2 border-white/20 hover:border-[var(--color-bmw-gold)] hover:text-[var(--color-bmw-gold)] hover:bg-transparent" onClick={() => navigate(`/product/${product.id}`)}>View</Button>
                </div>
            </div>
        </motion.div>
    );
};

const ProductGrid = ({ limit }) => {
    const displayProducts = limit ? products.slice(0, limit) : products;

    return (
        <section className="py-24 px-4 bg-black relative">
            {/* Background noise texture */}
            <div className='absolute inset-0 opacity-[0.03] pattern-noise pointer-events-none'></div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-6xl font-black italic uppercase text-white mb-4 tracking-tighter">
                        Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-bmw-red)] to-[var(--color-bmw-gold)]">Drops</span>
                    </h2>
                    <div className="h-1 w-24 bg-[var(--color-bmw-gold)] mx-auto mb-6"></div>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg font-light">
                        Official merchandise and performance parts.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {limit && (
                    <div className="text-center mt-16">
                        <Button variant="primary" onClick={() => window.location.href = '/shop'} className="px-8 py-3 text-lg">View All Products</Button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductGrid;
