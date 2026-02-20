'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@/hooks/useGSAP';
import styles from './Hero.module.css';

export default function Hero() {
    const containerRef = useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Animate label
        tl.from('.hero-label', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 0.2
        })
            // Animate title lines with clip-path reveal
            .from('.hero-title-clip', {
                clipPath: 'inset(0 100% 0 0)',
                opacity: 0,
                duration: 1.1,
                stagger: 0.18,
            }, '-=0.3')
            // Subtitle
            .from('.hero-subtitle', {
                opacity: 0,
                y: 20,
                duration: 0.7,
            }, '-=0.4')
            // Buttons
            .from('.hero-buttons', {
                opacity: 0,
                y: 30,
                duration: 0.8,
            }, '-=0.4')
            // Scroll cue
            .from('.hero-scroll-cue', {
                opacity: 0,
                duration: 0.6,
            }, '-=0.2')
            // Image
            .from('.hero-image-wrapper', {
                opacity: 0,
                x: 80,
                scale: 0.95,
                duration: 1.4,
                ease: "power4.out"
            }, '-=1.2');

        // Parallax effect on scroll
        gsap.to('.hero-image-inner', {
            yPercent: 25,
            ease: "none",
            scrollTrigger: {
                trigger: `.${styles.hero}`,
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });

        // Float the badge
        gsap.to('.hero-badge', {
            y: -10,
            duration: 3,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });

        // Animate the decorative ring
        gsap.to('.hero-ring', {
            rotation: 360,
            duration: 30,
            ease: 'none',
            repeat: -1,
        });
    }, []);

    return (
        <section id="home" className={styles.hero} ref={containerRef}>
            {/* Background grid lines */}
            <div className={styles.gridLines} aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className={styles.gridLine} />
                ))}
            </div>

            <div className="container">
                <div className={styles.heroInner}>
                    <div className={styles.heroContent}>
                        <div className={`${styles.heroLabel} hero-label`}>
                            <span className={styles.labelDot} />
                            Gurgaon&apos;s Premier Agency
                        </div>

                        <h1 className={styles.heroTitle}>
                            <span className={`${styles.titleClip} hero-title-clip`}>
                                Let us help
                            </span>
                            <span className={`${styles.titleClip} hero-title-clip`}>
                                you find your
                            </span>
                            <span className={`${styles.titleClip} ${styles.titleGold} hero-title-clip`}>
                                dream home.
                            </span>
                        </h1>

                        <p className={`${styles.heroSubtitle} hero-subtitle`}>
                            Curated luxury properties in Gurgaon&apos;s most sought-after
                            <br />neighborhoods — from DLF to Golf Course Road.
                        </p>

                        <div className={`${styles.heroCta} hero-buttons`}>
                            <button className="btn btn-primary" data-hover>
                                Explore Properties
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button className="btn btn-outline" data-hover>
                                Schedule Visit
                            </button>
                        </div>

                        <div className={`${styles.scrollCue} hero-scroll-cue`}>
                            <div className={styles.scrollLine} />
                            <span>Scroll to explore</span>
                        </div>
                    </div>

                    <div className={`${styles.heroImageArea} hero-image-wrapper`}>
                        {/* Decorative ring */}
                        <div className={`${styles.decorRing} hero-ring`} aria-hidden="true" />

                        {/* Main image */}
                        <div className={styles.imageFrame}>
                            <div className={`${styles.imagePlaceholder} hero-image-inner`}>
                                <Image
                                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85"
                                    alt="Luxury Property in Gurgaon"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    priority
                                />
                                <div className={styles.imageGradient} />
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className={`${styles.heroBadge} hero-badge`}>
                            <div className={styles.badgeInner}>
                                <span className={styles.badgeValue}>₹2 Cr — ₹15 Cr</span>
                                <span className={styles.badgeLabel}>Premium Range</span>
                            </div>
                            <div className={styles.badgePulse} />
                        </div>

                        {/* Corner accent */}
                        <div className={styles.cornerAccent} />
                    </div>
                </div>
            </div>
        </section>
    );
}
