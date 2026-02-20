'use client';

import Image from 'next/image';
import { useGSAP } from '@/hooks/useGSAP';
import gsap from 'gsap';
import styles from './Vision.module.css';

const features = [
    { icon: '⬡', label: 'Curated Selection', desc: 'Handpicked luxury properties in prime locations' },
    { icon: '◈', label: 'Expert Guidance', desc: 'Decade of expertise navigating Gurgaon\'s market' },
    { icon: '◉', label: 'White Glove Service', desc: 'Dedicated team from search to possession' },
];

export default function Vision() {
    const containerRef = useGSAP(() => {
        // Image grid items
        gsap.from('.vision-grid-item', {
            opacity: 0,
            scale: 0.85,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
                trigger: `.${styles.visionSection}`,
                start: 'top 72%',
                toggleActions: 'play none none reverse'
            }
        });

        // Content
        gsap.from('.vision-label', {
            opacity: 0,
            y: 20,
            duration: 0.7,
            scrollTrigger: {
                trigger: `.${styles.visionSection}`,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.vision-title', {
            opacity: 0,
            x: 60,
            duration: 1,
            delay: 0.15,
            scrollTrigger: {
                trigger: `.${styles.visionSection}`,
                start: 'top 72%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.vision-feature', {
            opacity: 0,
            x: 40,
            duration: 0.7,
            stagger: 0.13,
            delay: 0.3,
            scrollTrigger: {
                trigger: `.${styles.visionSection}`,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            }
        });

        // Parallax on images
        gsap.utils.toArray('.vision-image-inner').forEach((item, index) => {
            gsap.to(item, {
                yPercent: 12 + (index % 2) * 6,
                ease: "none",
                scrollTrigger: {
                    trigger: `.${styles.visionSection}`,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });
    }, []);

    const images = [
        { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85', label: 'Luxury Kitchen' },
        { url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=85', label: 'Modern Bath' },
        { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=85', label: 'Master Suite' },
        { url: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600&q=85', label: 'Living Space' },
    ];

    return (
        <section id="about" className={styles.visionSection} ref={containerRef}>
            <div className="container">
                <div className={styles.visionGrid}>
                    {/* Image Grid */}
                    <div className={styles.visionImageGrid}>
                        {images.map((img, i) => (
                            <div key={i} className={`${styles.gridItem} vision-grid-item`}>
                                <div className={`${styles.imageWrap} vision-image-inner`}>
                                    <Image src={img.url} alt={img.label} fill style={{ objectFit: 'cover' }} />
                                    <div className={styles.imageGradient} />
                                    <span className={styles.imageLabel}>{img.label}</span>
                                </div>
                            </div>
                        ))}
                        {/* Center badge */}
                        <div className={styles.centerBadge}>
                            <span className={styles.centerBadgeValue}>12+</span>
                            <span className={styles.centerBadgeLabel}>Years</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className={`${styles.visionContent}`}>
                        <span className={`${styles.visionLabel} vision-label`}>— Our Mission</span>

                        <h2 className={`section-title vision-title ${styles.visionTitle}`}>
                            Our vision is to be the most<br />
                            trusted agency in{' '}
                            <span className="highlight" style={{ fontStyle: 'italic' }}>Gurgaon</span>
                        </h2>

                        <div className={styles.features}>
                            {features.map((f, i) => (
                                <div key={i} className={`${styles.featureItem} vision-feature`} data-hover>
                                    <div className={styles.featureIcon}>{f.icon}</div>
                                    <div className={styles.featureText}>
                                        <span className={styles.featureLabel}>{f.label}</span>
                                        <span className={styles.featureDesc}>{f.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <a href="#contact" className={styles.linkArrow}>
                            Get in touch
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
