import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { products } from '../data/products';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id)) || products[0];

    return (
        <div className="min-h-screen bg-[var(--color-bmw-black)] pt-24 pb-20 px-4">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <motion.div
                        className="space-y-4"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="aspect-square bg-[#111] rounded-sm overflow-hidden">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="aspect-square bg-[#111] rounded-sm overflow-hidden cursor-pointer hover:opacity-80">
                                    <img src={product.image} alt="thumbnail" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Product Info */}
                    <motion.div
                        className="flex flex-col justify-center"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <span className="text-[var(--color-bmw-blue)] font-bold uppercase tracking-wider mb-2">{product.category}</span>
                        <h1 className="text-4xl md:text-5xl font-black italic text-white mb-4 uppercase">{product.name}</h1>
                        <p className="text-2xl text-gray-300 mb-6">${product.price.toFixed(2)}</p>

                        <p className="text-gray-400 mb-8 leading-relaxed">
                            High-quality {product.category.toLowerCase()} designed for the ultimate driving machine.
                            Engineered for durability and style. Limited edition drop.
                        </p>

                        <div className="space-y-4">
                            <div className="flex gap-4">
                                {['S', 'M', 'L', 'XL'].map(size => (
                                    <button key={size} className="w-12 h-12 border border-gray-700 hover:border-white text-gray-300 hover:text-white flex items-center justify-center font-bold transition-colors">
                                        {size}
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-4">
                                <Button className="flex-1">Add to Cart</Button>
                                <Button variant="outline">Wishlist</Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
