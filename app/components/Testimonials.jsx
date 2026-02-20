'use client';

import { useGSAP } from '@/hooks/useGSAP';
import gsap from 'gsap';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        text: "Working with this agency was an absolute pleasure. They helped us find our dream home in just 3 weeks. Professional, responsive, and truly caring about our needs.",
        name: "Rajesh Kumar",
        title: "CEO, TechVentures India",
        initials: "RK",
        color: "#C9A961"
    },
    {
        text: "Best real estate experience I've ever had. The team went above and beyond to ensure we found the perfect property within our exact requirements.",
        name: "Priya Sharma",
        title: "Architect, Design Studio",
        initials: "PS",
        color: "#8B9E7E"
    },
    {
        text: "Exceptional service from start to finish. They understood exactly what we were looking for and delivered beyond our expectations. True luxury professionals.",
        name: "Amit Patel",
        title: "Managing Director, Patel Group",
        initials: "AP",
        color: "#9E8B7E"
    }
];

export default function Testimonials() {
    const containerRef = useGSAP(() => {
        // Section header
        gsap.from('.testimonials-eyebrow', {
            opacity: 0,
            y: 20,
            duration: 0.7,
            scrollTrigger: {
                trigger: '.testimonials-eyebrow',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.testimonials-heading', {
            opacity: 0,
            y: 40,
            duration: 1,
            delay: 0.15,
            scrollTrigger: {
                trigger: '.testimonials-heading',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });

        // Cards
        const cards = document.querySelectorAll('.testimonial-card');
        cards.forEach((card, index) => {
            gsap.from(card, {
                opacity: 0,
                y: 60,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: 'top 88%',
                    toggleActions: 'play none none reverse'
                },
                delay: index * 0.16
            });
        });

        // Large quote mark
        gsap.from('.testimonials-quote-mark', {
            opacity: 0,
            scale: 0.5,
            duration: 1,
            ease: 'back.out(2)',
            scrollTrigger: {
                trigger: '.testimonials-quote-mark',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    }, []);

    const handleHover = (e, isEntering) => {
        const card = e.currentTarget;
        const avatar = card.querySelector(`.${styles.avatar}`);
        gsap.to(card, {
            y: isEntering ? -8 : 0,
            duration: 0.4,
            ease: "power2.out"
        });
        gsap.to(avatar, {
            scale: isEntering ? 1.1 : 1,
            duration: 0.4,
            ease: "back.out(2)"
        });
    };

    return (
        <section id="clients" className={styles.clientsSection} ref={containerRef}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={`${styles.sectionEyebrow} testimonials-eyebrow`}>
                        — Client Stories
                    </span>
                    <div className={styles.headerRow}>
                        <h2 className={`section-heading testimonials-heading ${styles.sectionTitle}`}>
                            What our clients say
                        </h2>
                        <div className={`${styles.quoteMark} testimonials-quote-mark`}>&ldquo;</div>
                    </div>
                </div>

                <div className={styles.testimonialsGrid}>
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`${styles.testimonialCard} testimonial-card`}
                            onMouseEnter={(e) => handleHover(e, true)}
                            onMouseLeave={(e) => handleHover(e, false)}
                            data-hover
                        >
                            <div className={styles.cardTop}>
                                <div className={styles.stars}>
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={styles.star}>★</span>
                                    ))}
                                </div>
                                <div className={styles.quoteIcon}>&ldquo;</div>
                            </div>

                            <p className={styles.testimonialText}>{testimonial.text}</p>

                            <div className={styles.clientInfo}>
                                <div
                                    className={styles.avatar}
                                    style={{ background: `${testimonial.color}22`, border: `1px solid ${testimonial.color}44` }}
                                >
                                    <span style={{ color: testimonial.color }}>{testimonial.initials}</span>
                                </div>
                                <div className={styles.clientDetails}>
                                    <span className={styles.clientName}>{testimonial.name}</span>
                                    <span className={styles.clientTitle}>{testimonial.title}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
