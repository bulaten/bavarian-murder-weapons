import tshirtMockup from '../assets/tshirt_mockup.png';
import tuningTurbo from '../assets/tuning_turbo.png';
import partWheel from '../assets/part_wheel.png';
import partExhaust from '../assets/part_exhaust.png';
import partKeyfob from '../assets/part_keyfob.png';
import m5Bodykit from '../assets/m5_bodykit.png';
import camoHat from '../assets/camo_hat.png';

export const products = [
    {
        id: 1,
        name: 'Tee Chest Big Logo',
        price: 35.00,
        image: tshirtMockup,
        category: 'Apparel',
        isNew: true
    },
    {
        id: 2,
        name: 'Camo Trucker Hat',
        price: 30.00,
        image: camoHat,
        category: 'Apparel',
        isNew: true
    },
    {
        id: 3,
        name: 'Round Logo Sticker',
        price: 8.00,
        image: 'https://placehold.co/400x400/000000/ffffff?text=BMW+Sticker',
        category: 'Accessories'
    },
    {
        id: 4,
        name: 'M5 RNG Body Kit',
        price: 4500.00,
        image: m5Bodykit,
        category: 'Parts',
        isNew: true
    },
    {
        id: 5,
        name: 'Air Freshener "Ride The Classic"',
        price: 12.00,
        image: 'https://placehold.co/400x400/1a1a1a/ffffff?text=Ride+The+Classic',
        category: 'Accessories'
    },
    {
        id: 6,
        name: 'Air Freshener "M50 Turbo"',
        price: 12.00,
        image: tuningTurbo,
        category: 'Accessories'
    },
    {
        id: 7,
        name: 'Black Coffee Mug',
        price: 20.00,
        image: 'https://placehold.co/400x400/000000/ffffff?text=Coffee+Mug',
        category: 'Accessories'
    },
    {
        id: 8,
        name: 'Carbon Fiber Key Fob',
        price: 45.00,
        image: partKeyfob,
        category: 'Accessories'
    },
    {
        id: 9,
        name: 'Alcantara Steering Wheel',
        price: 450.00,
        image: partWheel,
        category: 'Parts'
    },
    {
        id: 10,
        name: 'Titanium Exhaust Tips',
        price: 250.00,
        image: partExhaust,
        category: 'Parts'
    }
];
