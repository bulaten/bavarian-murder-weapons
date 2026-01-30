import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 font-bold uppercase tracking-wider text-sm transition-all duration-300 transform rounded-sm border";

    const variants = {
        primary: "bg-[var(--color-bmw-blue)] border-[var(--color-bmw-blue)] text-white hover:bg-[#005090] hover:border-[#005090]",
        outline: "bg-transparent border-white text-white hover:bg-white hover:text-[var(--color-bmw-black)]",
        red: "bg-[var(--color-bmw-red)] border-[var(--color-bmw-red)] text-white hover:bg-[#c00016] hover:border-[#c00016]"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
