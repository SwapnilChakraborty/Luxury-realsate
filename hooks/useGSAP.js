'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export function useGSAP(animationFn, dependencies = []) {
    const ref = useRef();

    useEffect(() => {
        if (!ref.current) return;

        const ctx = gsap.context(() => {
            animationFn();
        }, ref);

        return () => ctx.revert();
    }, dependencies);

    return ref;
}
