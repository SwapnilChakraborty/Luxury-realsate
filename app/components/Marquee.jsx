'use client';

import styles from './Marquee.module.css';

const items = [
    'DLF Woodland Heights',
    'Magnolias',
    'Ireo Victory Valley',
    'The Crest',
    'Emaar Palm Heights',
    'M3M Golf Estate',
    'DLF Camellias',
    'Sobha City',
    'Trump Towers',
    'Godrej Meridien',
];

export default function Marquee() {
    return (
        <section className={styles.marqueeSection}>
            <div className={styles.marqueeTrack}>
                <div className={styles.marqueeContent}>
                    {[...items, ...items].map((item, i) => (
                        <span key={i} className={styles.marqueeItem}>
                            <span className={styles.dot}>✦</span>
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
