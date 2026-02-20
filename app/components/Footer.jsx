'use client';

import styles from './Footer.module.css';

const footerLinks = {
    Company: [
        { label: 'About Us', href: '#about' },
        { label: 'Our Vision', href: '#about' },
        { label: 'Services', href: '#properties' },
        { label: 'Contact', href: '#contact' }
    ],
    Browse: [
        { label: 'For Sale', href: '#properties' },
        { label: 'For Rent', href: '#properties-rent' },
        { label: 'Investments', href: '#properties' },
        { label: 'Locations', href: '#' }
    ],
    Social: [
        { label: 'Instagram', href: '#' },
        { label: 'LinkedIn', href: '#' },
        { label: 'X / Twitter', href: '#' },
        { label: 'YouTube', href: '#' }
    ]
};

export default function Footer() {
    const scrollToSection = (e, sectionId) => {
        if (sectionId.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(sectionId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    };

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerTop}>
                    <div className={styles.footerBrand}>
                        <div className={styles.logo}>
                            <div className={styles.logoMark}>L</div>
                            <div className={styles.logoText}>
                                <span className={styles.logoMain}>Luxury</span>
                                <span className={styles.logoSub}>Real Estate · Gurgaon</span>
                            </div>
                        </div>
                        <p className={styles.brandDesc}>
                            Redefining the standard of luxury living in Gurgaon.
                            We connect discerning clients with the city&apos;s most
                            exceptional residences.
                        </p>
                    </div>

                    <div className={styles.footerNav}>
                        {Object.entries(footerLinks).map(([title, links]) => (
                            <div key={title} className={styles.navGroup}>
                                <h4 className={styles.navTitle}>{title}</h4>
                                <ul className={styles.navList}>
                                    {links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                onClick={(e) => scrollToSection(e, link.href)}
                                                className={styles.navLink}
                                                data-hover
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <div className={styles.bottomLeft}>
                        <p className={styles.copyright}>
                            © 2026 Luxury Real Estate. Handcrafted for excellence.
                        </p>
                    </div>
                    <div className={styles.bottomRight}>
                        <a href="#" className={styles.legalLink}>Privacy Policy</a>
                        <span className={styles.separator}>·</span>
                        <a href="#" className={styles.legalLink}>Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
