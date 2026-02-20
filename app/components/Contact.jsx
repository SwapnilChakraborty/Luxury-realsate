'use client';

import { useState } from 'react';
import { useGSAP } from '@/hooks/useGSAP';
import gsap from 'gsap';
import styles from './Contact.module.css';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: 'buy' });
    const [submitted, setSubmitted] = useState(false);

    const containerRef = useGSAP(() => {
        gsap.from('.contact-heading-area', {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: `.${styles.contactSection}`,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.contact-form-wrapper', {
            opacity: 0,
            x: -60,
            duration: 1,
            delay: 0.2,
            scrollTrigger: {
                trigger: `.${styles.contactSection}`,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.contact-aside', {
            opacity: 0,
            x: 60,
            duration: 1,
            delay: 0.2,
            scrollTrigger: {
                trigger: `.${styles.contactSection}`,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.hours-item', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            delay: 0.5,
            scrollTrigger: {
                trigger: '.contact-aside',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    }, []);

    const handleInputFocus = (e) => {
        const wrapper = e.target.closest(`.${styles.inputWrapper}`);
        if (wrapper) gsap.to(wrapper, { borderColor: 'rgba(201, 169, 97, 0.7)', duration: 0.3 });
    };

    const handleInputBlur = (e) => {
        const wrapper = e.target.closest(`.${styles.inputWrapper}`);
        if (wrapper) gsap.to(wrapper, { borderColor: 'rgba(201, 169, 97, 0.18)', duration: 0.3 });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');

        gsap.to(btn, { scale: 0.97, duration: 0.1, yoyo: true, repeat: 1 });

        setTimeout(() => {
            setSubmitted(true);
            gsap.from('.success-message', { opacity: 0, y: 20, duration: 0.6, ease: 'back.out(2)' });

            setTimeout(() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', phone: '', interest: 'buy' });
            }, 3500);
        }, 500);
    };

    return (
        <section id="contact" className={styles.contactSection} ref={containerRef}>
            <div className="container">
                {/* Header */}
                <div className={`${styles.contactHeader} contact-heading-area`}>
                    <span className={styles.eyebrow}>— Get in Touch</span>
                    <h2 className={`section-title ${styles.contactTitle}`}>
                        Let&apos;s find your<br />
                        <span className={styles.titleGold}>perfect property</span>
                    </h2>
                </div>

                <div className={styles.contactGrid}>
                    {/* Form */}
                    <div className="contact-form-wrapper">
                        {submitted ? (
                            <div className={`${styles.successMessage} success-message`}>
                                <div className={styles.successIcon}>✓</div>
                                <h3>Message Received!</h3>
                                <p>Our team will contact you within 24 hours.</p>
                            </div>
                        ) : (
                            <form className={styles.contactForm} onSubmit={handleSubmit}>
                                <div className={styles.formRow}>
                                    <div className={styles.inputWrapper}>
                                        <label className={styles.inputLabel}>Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className={`contact-input ${styles.input}`}
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            onFocus={handleInputFocus}
                                            onBlur={handleInputBlur}
                                            required
                                        />
                                    </div>
                                    <div className={styles.inputWrapper}>
                                        <label className={styles.inputLabel}>Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="you@example.com"
                                            className={`contact-input ${styles.input}`}
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            onFocus={handleInputFocus}
                                            onBlur={handleInputBlur}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.inputWrapper}>
                                    <label className={styles.inputLabel}>Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        className={`contact-input ${styles.input}`}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        onFocus={handleInputFocus}
                                        onBlur={handleInputBlur}
                                        required
                                    />
                                </div>

                                <div className={styles.inputWrapper}>
                                    <label className={styles.inputLabel}>I&apos;m interested in</label>
                                    <div className={styles.toggleGroup}>
                                        {['buy', 'rent', 'invest'].map((opt) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                className={`${styles.toggleBtn} ${formData.interest === opt ? styles.toggleActive : ''}`}
                                                onClick={() => setFormData({ ...formData, interest: opt })}
                                                data-hover
                                            >
                                                {opt.charAt(0).toUpperCase() + opt.slice(1)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button type="submit" className={`btn btn-primary submit-button ${styles.submitBtn}`} data-hover>
                                    Schedule Consultation
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path d="M3.75 9h10.5M10.5 5.25 14.25 9l-3.75 3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Aside */}
                    <div className={`${styles.contactAside} contact-aside`}>
                        <div className={styles.asideCard}>
                            <h3 className={styles.asideTitle}>Business Hours</h3>
                            <div className={styles.hoursList}>
                                {[
                                    { day: 'Monday — Friday', hours: '9:00 AM — 7:00 PM' },
                                    { day: 'Saturday', hours: '10:00 AM — 5:00 PM' },
                                    { day: 'Sunday', hours: 'By Appointment' },
                                ].map((item, i) => (
                                    <div key={i} className={`${styles.hoursItem} hours-item`}>
                                        <span className={styles.hoursDay}>{item.day}</span>
                                        <span className={styles.hoursTime}>{item.hours}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.contactInfo}>
                            <a href="tel:+911234567890" className={styles.contactLink} data-hover>
                                <span className={styles.contactLinkIcon}>☎</span>
                                <div>
                                    <span className={styles.contactLinkLabel}>Call us</span>
                                    <span className={styles.contactLinkValue}>+91 123 456 7890</span>
                                </div>
                            </a>
                            <a href="mailto:hello@luxuryrealestate.in" className={styles.contactLink} data-hover>
                                <span className={styles.contactLinkIcon}>✉</span>
                                <div>
                                    <span className={styles.contactLinkLabel}>Email us</span>
                                    <span className={styles.contactLinkValue}>hello@luxuryrealestate.in</span>
                                </div>
                            </a>
                        </div>

                        <div className={styles.socialRow}>
                            {['Instagram', 'LinkedIn', 'YouTube'].map((s) => (
                                <a key={s} href="#" className={styles.socialBtn} data-hover aria-label={s}>
                                    {s[0]}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
