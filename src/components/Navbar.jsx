import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Tuning', path: '/tuning' },
        { name: 'About', path: '/about' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* CSS/SVG Recreated Logo (Scalable, No Background) */}
                <Link to="/" className="flex items-stretch gap-2 group">
                    {/* German Flag Stripe (Slanted) */}
                    <div className="flex -skew-x-12">
                        <div className="w-1 md:w-1.5 h-7 md:h-9 bg-black border-l border-white/20"></div>
                        <div className="w-1 md:w-1.5 h-7 md:h-9 bg-[var(--color-bmw-red)]"></div>
                        <div className="w-1 md:w-1.5 h-7 md:h-9 bg-[var(--color-bmw-gold)]"></div>
                    </div>

                    {/* Text Stack */}
                    <div className="flex flex-col justify-center leading-[0.85]">
                        <span className="text-white font-black text-sm md:text-base tracking-tighter">BAVARIAN</span>
                        <span className="text-white font-black text-sm md:text-base tracking-tighter">MURDER</span>
                        <span className="text-white font-black text-sm md:text-base tracking-tighter">WEAPONS</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="relative text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold overflow-hidden group"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--color-bmw-gold)] transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                    <button className="relative text-white hover:text-[var(--color-bmw-gold)] transition-colors p-2">
                        <ShoppingCart size={24} />
                        <span className="absolute top-0 right-0 bg-[var(--color-bmw-red)] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md shadow-red-900/50">2</span>
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button className="text-white hover:text-[var(--color-bmw-gold)] transition-colors">
                        <ShoppingCart size={24} />
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white hover:text-[var(--color-bmw-gold)]"
                    >
                        {isOpen ? <X size={32} /> : <Menu size={32} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: '100vh' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="absolute top-0 left-0 w-full h-screen bg-black z-[60] flex flex-col items-center justify-center gap-8"
                >
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-6 right-6 text-white hover:text-[var(--color-bmw-gold)]"
                    >
                        <X size={32} />
                    </button>

                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:text-[var(--color-bmw-gold)] text-3xl font-black uppercase tracking-wider transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
