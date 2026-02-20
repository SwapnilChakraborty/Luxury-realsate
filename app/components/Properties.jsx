'use client';

import Image from 'next/image';
import { useGSAP } from '@/hooks/useGSAP';
import gsap from 'gsap';
import styles from './Properties.module.css';

export default function Properties({ type = 'sale' }) {
    const isSale = type === 'sale';
    const sectionId = isSale ? 'properties' : 'properties-rent';

    const properties = isSale ? [
        {
            title: 'DLF Woodland Heights',
            location: 'Sector 54, Gurgaon',
            details: '4 BHK · 3,200 sq ft',
            price: '₹4.2 Cr',
            tag: 'Featured',
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&q=85'
        },
        {
            title: 'The Magnolias',
            location: 'Golf Course Road',
            details: '3 BHK · 2,800 sq ft',
            price: '₹3.8 Cr',
            tag: 'New',
            image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&q=85'
        },
        {
            title: 'Ireo Victory Valley',
            location: 'Sector 67, Gurgaon',
            details: '4 BHK · 3,500 sq ft',
            price: '₹5.1 Cr',
            tag: 'Premium',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=85'
        }
    ] : [
        {
            title: 'DLF Camellias',
            location: 'DLF Phase 5, Gurgaon',
            details: '3 BHK · 2,500 sq ft',
            price: '₹1.8 L/mo',
            tag: 'Luxury',
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=700&q=85'
        },
        {
            title: 'Vatika City Point',
            location: 'Sector 82, Gurgaon',
            details: '2 BHK · 1,800 sq ft',
            price: '₹85 K/mo',
            tag: 'Available',
            image: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=700&q=85'
        },
        {
            title: 'M3M Golf Estate',
            location: 'Sector 65, Gurgaon',
            details: '4 BHK · 3,000 sq ft',
            price: '₹2.2 L/mo',
            tag: 'Rare Find',
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=85'
        }
    ];

    const containerRef = useGSAP(() => {
        const cards = document.querySelectorAll(`.property-card-${type}`);

        // Heading reveal
        gsap.from(`.section-heading-${type}`, {
            opacity: 0,
            y: 40,
            duration: 1,
            scrollTrigger: {
                trigger: `.section-heading-${type}`,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from(`.section-line-${type}`, {
            scaleX: 0,
            duration: 0.8,
            delay: 0.3,
            transformOrigin: 'left',
            scrollTrigger: {
                trigger: `.section-heading-${type}`,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });

        // Cards stagger reveal
        cards.forEach((card, index) => {
            gsap.from(card, {
                opacity: 0,
                y: 80,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: 'top 88%',
                    toggleActions: 'play none none reverse'
                },
                delay: (index % 3) * 0.14
            });
        });
    }, [type]);

    const handleCardHover = (e, isEntering) => {
        const card = e.currentTarget;
        const img = card.querySelector(`.${styles.propertyImage}`);
        const tag = card.querySelector(`.${styles.propertyTag}`);
        const info = card.querySelector(`.${styles.propertyInfo}`);
        const cta = card.querySelector(`.${styles.cardCta}`);

        if (isEntering) {
            gsap.to(card, { y: -8, duration: 0.4, ease: "power2.out" });
            gsap.to(img, { scale: 1.08, duration: 0.7, ease: "power2.out" });
            gsap.to(cta, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" });
        } else {
            gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out" });
            gsap.to(img, { scale: 1, duration: 0.6, ease: "power2.out" });
            gsap.to(cta, { opacity: 0, y: 10, duration: 0.3 });
        }
    };

    return (
        <section
            id={sectionId}
            className={`${styles.propertiesSection} ${!isSale ? styles.rentSection : ''}`}
            ref={containerRef}
        >
            <div className="container">
                <div className={styles.sectionHeader}>
                    <div className={styles.sectionHeaderLeft}>
                        <span className={styles.sectionEyebrow}>
                            {isSale ? '— For Sale' : '— For Rent'}
                        </span>
                        <h2 className={`section-heading section-heading-${type} ${styles.sectionTitle}`}>
                            {isSale ? 'Exclusive Properties' : 'Premium Rentals'}
                        </h2>
                    </div>
                    <div className={`${styles.sectionLine} section-line-${type}`} />
                </div>

                <div className={styles.propertiesGrid}>
                    {properties.map((property, index) => (
                        <div
                            key={index}
                            className={`${styles.propertyCard} property-card-${type}`}
                            onMouseEnter={(e) => handleCardHover(e, true)}
                            onMouseLeave={(e) => handleCardHover(e, false)}
                            data-hover
                        >
                            <div className={styles.propertyImageWrapper}>
                                <div className={styles.propertyImage}>
                                    <Image
                                        src={property.image}
                                        alt={property.title}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className={styles.propertyImageOverlay} />
                                <span className={styles.propertyTag}>{property.tag}</span>
                                <div className={styles.cardCta}>
                                    <span>View Details →</span>
                                </div>
                            </div>

                            <div className={styles.propertyInfo}>
                                <div className={styles.propertyMeta}>
                                    <span className={styles.propertyLocation}>
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginRight: '4px', verticalAlign: 'middle' }}>
                                            <path d="M6 1C4.067 1 2.5 2.567 2.5 4.5 2.5 7.5 6 11 6 11s3.5-3.5 3.5-6.5C9.5 2.567 7.933 1 6 1z" stroke="currentColor" strokeWidth="1" />
                                        </svg>
                                        {property.location}
                                    </span>
                                    <span className={styles.propertyDetails}>{property.details}</span>
                                </div>
                                <div className={styles.propertyBottom}>
                                    <h3 className={styles.propertyTitle}>{property.title}</h3>
                                    <p className={styles.propertyPrice}>{property.price}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
