import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal — CSS-only recreation of the Framer MotionLayerScroller.
 * Wraps children in a div that fades/slides in when scrolled into view.
 * Props: direction ('up'|'down'|'left'|'right'), delay (ms), duration (ms)
 */
const ScrollReveal = ({
    children,
    direction = 'up',
    delay = 0,
    duration = 600,
    className = '',
    once = true,
    distance = 40,
}) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (once) observer.unobserve(entry.target);
                } else if (!once) {
                    setIsVisible(false);
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [once]);

    const transforms = {
        up: `translateY(${distance}px)`,
        down: `translateY(-${distance}px)`,
        left: `translateX(${distance}px)`,
        right: `translateX(-${distance}px)`,
    };

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translate(0)' : transforms[direction],
                transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
