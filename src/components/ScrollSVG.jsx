import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ScrollSVG = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={ref} className="w-full h-32 md:h-48 flex items-center justify-center overflow-hidden">
            <svg width="100%" height="100%" viewBox="0 0 1000 200" preserveAspectRatio="none">
                <motion.path
                    d="M0 100 Q 250 50 500 100 T 1000 100"
                    fill="none"
                    stroke="var(--color-bmw-blue)"
                    strokeWidth="4"
                    style={{ pathLength, opacity: pathLength }}
                />
                <motion.path
                    d="M0 100 Q 250 150 500 100 T 1000 100"
                    fill="none"
                    stroke="var(--color-bmw-red)"
                    strokeWidth="4"
                    style={{ pathLength, opacity: pathLength }}
                />
            </svg>
        </div>
    );
};

export default ScrollSVG;
