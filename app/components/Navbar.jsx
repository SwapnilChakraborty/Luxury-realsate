'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import styles from './Navbar.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollToPlugin);
}

const navLinks = [
    { label: 'Home', id: '#home' },
    { label: 'About', id: '#about' },
    { label: 'Properties', id: '#properties' },
    { label: 'Clients', id: '#clients' },
    { label: 'Contact', id: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const mobileMenuRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.pageYOffset > 80);
        };
        window.addEventListener('scroll', handleScroll);

        // Animate navbar entrance
        gsap.from('.navbar-inner', {
            y: -100,
            opacity: 0,
            duration: 0.8,
            delay: 0.5,
            ease: 'power3.out'
        });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!mobileMenuRef.current) return;
        if (menuOpen) {
            gsap.fromTo(mobileMenuRef.current,
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
            );
        }
    }, [menuOpen]);

    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        setMenuOpen(false);
        const target = document.querySelector(sectionId);
        if (target) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: { y: target, offsetY: 80 },
                ease: "power3.inOut"
            });
        }
    };

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className="container">
                <div className={`${styles.navContent} navbar-inner`}>
                    {/* Logo */}
                    <a href="#home" className={styles.logo} onClick={(e) => scrollToSection(e, '#home')} data-hover>
                        <div className={styles.logoMark}>
                            <span>L</span>
                        </div>
                        <div className={styles.logoText}>
                            <span className={styles.logoMain}>Luxury</span>
                            <span className={styles.logoSub}>Real Estate · Gurgaon</span>
                        </div>
                    </a>

                    {/* Desktop nav */}
                    <ul className={styles.navLinks}>
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={link.id}
                                    onClick={(e) => scrollToSection(e, link.id)}
                                    data-hover
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Button */}
                    <a
                        href="#contact"
                        className={`${styles.navCta} btn btn-primary`}
                        onClick={(e) => scrollToSection(e, '#contact')}
                        data-hover
                    >
                        Book a Visit
                    </a>

                    {/* Hamburger */}
                    <button
                        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        data-hover
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className={styles.mobileMenu} ref={mobileMenuRef}>
                    <ul>
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <a href={link.id} onClick={(e) => scrollToSection(e, link.id)}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className={styles.mobileCtaLink}>
                                Book a Visit →
                            </a>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}
