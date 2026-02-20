'use client';

import { useEffect, useRef } from 'react';
import { useGSAP } from '@/hooks/useGSAP';
import gsap from 'gsap';
import styles from './Stats.module.css';

const stats = [
    { value: 850, suffix: '+', label: 'Properties Sold', prefix: '' },
    { value: 12, suffix: '+', label: 'Years of Excellence', prefix: '' },
    { value: 98, suffix: '%', label: 'Client Satisfaction', prefix: '' },
    { value: 2400, suffix: '+', label: 'Happy Families', prefix: '' },
];

export default function Stats() {
    const containerRef = useGSAP(() => {
        // Reveal container
        gsap.from(`.${styles.statsWrapper}`, {
            opacity: 0,
            y: 60,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: `.${styles.statsSection}`,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        // Animate each stat item
        gsap.utils.toArray(`.${styles.statItem}`).forEach((item, i) => {
            gsap.from(item, {
                opacity: 0,
                y: 40,
                duration: 0.7,
                delay: i * 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: `.${styles.statsSection}`,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Counter animation
        stats.forEach((stat, i) => {
            const el = document.querySelector(`[data-count="${i}"]`);
            if (!el) return;

            const obj = { val: 0 };
            gsap.to(obj, {
                val: stat.value,
                duration: 2,
                delay: i * 0.15,
                ease: 'power2.out',
                onUpdate: () => {
                    el.textContent = stat.prefix + Math.round(obj.val).toLocaleString() + stat.suffix;
                },
                scrollTrigger: {
                    trigger: `.${styles.statsSection}`,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
    }, []);

    return (
        <section className={styles.statsSection} ref={containerRef}>
            <div className="container">
                <div className={`${styles.statsWrapper}`}>
                    {stats.map((stat, i) => (
                        <div key={i} className={styles.statItem}>
                            <div className={styles.statValueWrapper}>
                                <span className={styles.statValue} data-count={i}>
                                    {stat.prefix}0{stat.suffix}
                                </span>
                            </div>
                            <div className={styles.statDivider} />
                            <p className={styles.statLabel}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
