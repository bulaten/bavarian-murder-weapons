import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[var(--color-bmw-dark-gray)] text-gray-400 py-12 border-t border-gray-800">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div className="space-y-4">
                    <h3 className="text-white text-xl font-bold uppercase tracking-wider">
                        Bavarian<span className="text-[var(--color-bmw-blue)]">Murder</span>Weapons
                    </h3>
                    <p className="text-sm">
                        Premium lifestyle and tuning for the ultimate driving machine enthusiasts.
                        Based in San Diego, CA.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h4 className="text-white font-bold uppercase mb-4">Shop</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/shop" className="hover:text-[var(--color-bmw-blue)] transition-colors">All Products</Link></li>
                        <li><Link to="/shop" className="hover:text-[var(--color-bmw-blue)] transition-colors">Apparel</Link></li>
                        <li><Link to="/shop" className="hover:text-[var(--color-bmw-blue)] transition-colors">Accessories</Link></li>
                        <li><Link to="/shop" className="hover:text-[var(--color-bmw-blue)] transition-colors">Car Parts</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold uppercase mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/about" className="hover:text-[var(--color-bmw-blue)] transition-colors">About Us</Link></li>
                        <li><Link to="/tuning" className="hover:text-[var(--color-bmw-blue)] transition-colors">Tuning Services</Link></li>
                        <li><Link to="/contact" className="hover:text-[var(--color-bmw-blue)] transition-colors">Contact</Link></li>
                    </ul>
                </div>

                {/* Social */}
                <div>
                    <h4 className="text-white font-bold uppercase mb-4">Follow Us</h4>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-[var(--color-bmw-blue)] transition-colors"><Instagram size={24} /></a>
                        <a href="#" className="hover:text-[var(--color-bmw-blue)] transition-colors"><Facebook size={24} /></a>
                        <a href="#" className="hover:text-[var(--color-bmw-blue)] transition-colors"><Twitter size={24} /></a>
                    </div>
                    <p className="mt-4 text-xs">
                        © {new Date().getFullYear()} Bavarian Murder Weapons.<br />All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
