import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import AboutSection from '../components/AboutSection';
import ScrollSVG from '../components/ScrollSVG';

const Home = () => {
    return (
        <>
            <Hero />
            <ScrollSVG />
            <ProductGrid limit={4} />
            <div className="py-10 bg-[var(--color-bmw-black)]">
                <ScrollSVG />
            </div>
            <AboutSection />
            <ScrollSVG />
        </>
    );
};

export default Home;
