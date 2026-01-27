'use client';

import styles from './mending.module.scss';
import { Navbar } from '../components/Navbar';
import { useState, useMemo } from 'react';

// Sample tailors data
const tailorsData = [
    { name: "Elite Tailoring", distance: "0.3 mi", rating: 4.9, baseMultiplier: 1.0 },
    { name: "Master Stitches", distance: "0.5 mi", rating: 4.8, baseMultiplier: 0.95 },
    { name: "Quick Fix Tailors", distance: "0.8 mi", rating: 4.7, baseMultiplier: 0.85 },
    { name: "Precision Alterations", distance: "1.2 mi", rating: 4.6, baseMultiplier: 0.90 }
];

// Repair options by clothing type
const repairsByClothing = {
    shirt: [
        { repair: 'button', label: 'Button Replacement', price: 8 },
        { repair: 'hem', label: 'Hem Shirt', price: 15 },
        { repair: 'shorten', label: 'Shorten Sleeves', price: 18 },
        { repair: 'resize', label: 'Take In/Let Out', price: 30 },
        { repair: 'patch', label: 'Patch/Repair', price: 20 }
    ],
    pants: [
        { repair: 'hem', label: 'Hem Pants', price: 15 },
        { repair: 'zipper', label: 'Zipper Replacement', price: 25 },
        { repair: 'resize', label: 'Take In/Let Out Waist', price: 35 },
        { repair: 'patch', label: 'Patch/Repair', price: 20 },
        { repair: 'taper', label: 'Taper Legs', price: 30 }
    ],
    dress: [
        { repair: 'hem', label: 'Hem Dress', price: 20 },
        { repair: 'zipper', label: 'Zipper Replacement', price: 30 },
        { repair: 'resize', label: 'Take In/Let Out', price: 40 },
        { repair: 'lining', label: 'Lining Repair', price: 45 },
        { repair: 'strap', label: 'Strap Adjustment', price: 15 }
    ],
    jacket: [
        { repair: 'zipper', label: 'Zipper Replacement', price: 35 },
        { repair: 'button', label: 'Button Replacement', price: 10 },
        { repair: 'shorten', label: 'Shorten Sleeves', price: 25 },
        { repair: 'lining', label: 'Lining Repair', price: 50 },
        { repair: 'patch', label: 'Patch/Repair', price: 25 }
    ],
    skirt: [
        { repair: 'hem', label: 'Hem Skirt', price: 15 },
        { repair: 'zipper', label: 'Zipper Replacement', price: 25 },
        { repair: 'resize', label: 'Take In/Let Out Waist', price: 30 },
        { repair: 'lining', label: 'Lining Repair', price: 35 },
        { repair: 'patch', label: 'Patch/Repair', price: 20 }
    ],
    suit: [
        { repair: 'hem', label: 'Hem Pants', price: 20 },
        { repair: 'shorten', label: 'Shorten Jacket Sleeves', price: 30 },
        { repair: 'resize', label: 'Take In/Let Out', price: 50 },
        { repair: 'lining', label: 'Lining Repair', price: 55 },
        { repair: 'button', label: 'Button Replacement', price: 12 }
    ]
};

export default function MendingPage(){
    const [selectedClothing, setSelectedClothing] = useState<string | null>(null);
    const [selectedRepairs, setSelectedRepairs] = useState<Array<{repair: string, price: number, label: string}>>([]);

    // Get repair options for selected clothing
    const currentRepairs = selectedClothing ? repairsByClothing[selectedClothing as keyof typeof repairsByClothing] : [];

    // Calculate total cost
    const totalCost = selectedRepairs.reduce((sum, r) => sum + r.price, 0);

    const handleClothingSelect = (clothing: string) => {
        setSelectedClothing(clothing);
        setSelectedRepairs([]);
    };

    const handleRepairToggle = (repair: string, label: string, price: number) => {
        setSelectedRepairs(prev => {
            const exists = prev.find(r => r.repair === repair);
            if (exists) {
                return prev.filter(r => r.repair !== repair);
            } else {
                return [...prev, { repair, label, price }];
            }
        });
    };

    const handleBookService = () => {
        if (selectedClothing && selectedRepairs.length > 0) {
            alert('Booking feature coming soon! You will be able to select a tailor and schedule your appointment.');
        }
    };
    return(
        <div className={styles['mend-root']}>
        <Navbar />
        <body>
            <header>
                <h1 className={styles['mend-title']}>Tailor Cost Calculator</h1>
                <p className={styles['subtitle']}>Get instant pricing from local tailors near you</p>
            </header>

            <div className={styles['container']}>
                <div className={styles['steps-wrapper']}>
                    {/* <!-- Left Column: Selections --> */}
                    <div>
                        {/* Step 1: Choose Clothing */}
                        <div className={styles['selection-section']}>
                            <h2><span className={styles['step-number']}>1</span> Choose Clothing Type</h2>
                            <div className={styles['options-grid']} id="clothingOptions">
                                <div 
                                    className={`${styles['option-card']} ${selectedClothing === 'shirt' ? styles['selected'] : ''}`}
                                    onClick={() => handleClothingSelect('shirt')}
                                >
                                    <div className={styles['option-icon']}>👔</div>
                                    <div className={styles['option-label']}>Shirt</div>
                                </div>
                                <div 
                                    className={`${styles['option-card']} ${selectedClothing === 'pants' ? styles['selected'] : ''}`}
                                    onClick={() => handleClothingSelect('pants')}
                                >
                                    <div className={styles['option-icon']}>👖</div>
                                    <div className={styles['option-label']}>Pants</div>
                                </div>
                                <div 
                                    className={`${styles['option-card']} ${selectedClothing === 'dress' ? styles['selected'] : ''}`}
                                    onClick={() => handleClothingSelect('dress')}
                                >
                                    <div className={styles['option-icon']}>👗</div>
                                    <div className={styles['option-label']}>Dress</div>
                                </div>
                                <div 
                                    className={`${styles['option-card']} ${selectedClothing === 'jacket' ? styles['selected'] : ''}`}
                                    onClick={() => handleClothingSelect('jacket')}
                                >
                                    <div className={styles['option-icon']}>🧥</div>
                                    <div className={styles['option-label']}>Jacket</div>
                                </div>
                                <div 
                                    className={`${styles['option-card']} ${selectedClothing === 'skirt' ? styles['selected'] : ''}`}
                                    onClick={() => handleClothingSelect('skirt')}
                                >
                                    <div className={styles['option-icon']}>👚</div>
                                    <div className={styles['option-label']}>Skirt</div>
                                </div>
                                <div 
                                    className={`${styles['option-card']} ${selectedClothing === 'suit' ? styles['selected'] : ''}`}
                                    onClick={() => handleClothingSelect('suit')}
                                >
                                    <div className={styles['option-icon']}>🤵</div>
                                    <div className={styles['option-label']}>Suit</div>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Step 2: Choose Repairs --> */}
                        {selectedClothing && (
                            <div className={styles['selection-section']} style={{marginTop: '2rem'}}>
                                <h2><span className={styles['step-number']}>2</span> Select Repair Services</h2>
                                <div className={styles['repair-options']}>
                                    {currentRepairs.map((repair, index) => (
                                        <div
                                            key={repair.repair}
                                            className={`${styles['repair-option']} ${selectedRepairs.some(r => r.repair === repair.repair) ? styles['selected'] : ''}`}
                                            onClick={() => handleRepairToggle(repair.repair, repair.label, repair.price)}
                                            style={{animation: `fadeInUp 0.4s ease-out ${index * 0.1}s backwards`}}
                                        >
                                            <div className={styles['repair-info']}>
                                                <div className={styles['repair-checkbox']}></div>
                                                <div className={styles['repair-label']}>{repair.label}</div>
                                            </div>
                                            <div className={styles['repair-price']}>${repair.price}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Results */}
                    <div>
                        <div className={styles['results-section']}>
                            <h2>Your Estimate</h2>
                            
                            {(!selectedClothing || selectedRepairs.length === 0) ? (
                                <div className={styles['empty-state']}>
                                    <div className={styles['empty-state-icon']}>📋</div>
                                    <p>Select a clothing type and repair services to see pricing</p>
                                </div>
                            ) : (
                                <div>
                                    <div className={styles['summary-item']}>
                                        <div className={styles['summary-label']}>Clothing Type</div>
                                        <div className={styles['summary-value']}>{selectedClothing?.charAt(0).toUpperCase()}{selectedClothing?.slice(1)}</div>
                                    </div>

                                    <div className={styles['summary-item']}>
                                        <div className={styles['summary-label']}>Selected Services</div>
                                        <div className={styles['summary-value']}>{selectedRepairs.map(r => r.label).join(', ')}</div>
                                    </div>

                                    <div className={styles['total-cost']}>
                                        <div className={styles['total-label']}>Estimated Total</div>
                                        <div className={styles['total-amount']}>${totalCost}</div>
                                    </div>

                                    <div className={styles['tailors-list']}>
                                        <h3>Local Tailors Near You</h3>
                                        <div>
                                            {tailorsData.map(tailor => {
                                                const tailorPrice = Math.round(totalCost * tailor.baseMultiplier);
                                                return (
                                                    <div key={tailor.name} className={styles['tailor-card']}>
                                                        <div className={styles['tailor-header']}>
                                                            <div className={styles['tailor-name']}>{tailor.name}</div>
                                                            <div className={styles['tailor-price']}>${tailorPrice}</div>
                                                        </div>
                                                        <div className={styles['tailor-info']}>
                                                            <div className={styles['tailor-rating']}>⭐ {tailor.rating}</div>
                                                            <div>📍 {tailor.distance}</div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <button className={styles['cta-button']} onClick={handleBookService}>Book Service</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <footer>
                <div className={styles["container"]}>
                    <div className={styles["footer-content"]}>
                        <div className={styles["footer-section"]}>
                            <h4>About Us</h4>
                            <p>Connecting you with quality tailors and transparent pricing for all your clothing repair needs.</p>
                        </div>
                        <div className={styles["footer-section"]}>
                            <h4>Contact</h4>
                            <p>Email: info@tailorcalculator.com</p>
                        </div>
                    </div>
                    <div className={styles["footer-bottom"]}>
                        <p>&copy; 2026 Tailor Cost Calculator. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </body>
        </div>
    );
}