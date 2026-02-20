'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Vision from './components/Vision';
import Properties from './components/Properties';
import Marquee from './components/Marquee';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        // Scroll progress indicator
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);

        gsap.to(progressBar, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3
            }
        });

        // Custom cursor
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
            let mouseX = 0, mouseY = 0;
            let followerX = 0, followerY = 0;

            const onMouseMove = (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                gsap.to(cursor, {
                    x: mouseX,
                    y: mouseY,
                    duration: 0.1,
                    ease: "power2.out"
                });
            };

            const animFollower = () => {
                followerX += (mouseX - followerX) * 0.1;
                followerY += (mouseY - followerY) * 0.1;
                gsap.set(follower, { x: followerX, y: followerY });
                requestAnimationFrame(animFollower);
            };
            animFollower();

            window.addEventListener('mousemove', onMouseMove);

            const hoverables = document.querySelectorAll('a, button, [data-hover]');
            hoverables.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('hovering');
                    follower.classList.add('hovering');
                });
                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('hovering');
                    follower.classList.remove('hovering');
                });
            });

            return () => {
                window.removeEventListener('mousemove', onMouseMove);
                progressBar.remove();
            };
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.globalTimeline.timeScale(0.01);
        }

        return () => {
            progressBar.remove();
        };
    }, []);

    return (
        <>
            {/* Noise texture */}
            <div className="noise-overlay" aria-hidden="true" />

            {/* Ambient glow orbs */}
            <div className="ambient-glow ambient-glow-1" aria-hidden="true" />
            <div className="ambient-glow ambient-glow-2" aria-hidden="true" />

            {/* Custom cursor */}
            <div ref={cursorRef} className="cursor" aria-hidden="true" />
            <div ref={followerRef} className="cursor-follower" aria-hidden="true" />

            <Navbar />
            <main>
                <Hero />
                <Stats />
                <Vision />
                <Marquee />
                <Properties type="sale" />
                <Properties type="rent" />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
