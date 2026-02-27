import React, { useRef, useState, useEffect } from 'react';

/**
 * HorizontalScroller — A horizontal scrolling card container.
 * Drag or scroll horizontally through cards. Shows progress indicator.
 * Recreates Framer HorizontalScroller.
 */
const HorizontalScroller = ({ children, className = '' }) => {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [progress, setProgress] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartX = useRef(0);
    const scrollStartX = useRef(0);

    const updateScroll = () => {
        if (!scrollRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setCanScrollLeft(scrollLeft > 10);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        setProgress(scrollWidth > clientWidth ? scrollLeft / (scrollWidth - clientWidth) : 0);
    };

    useEffect(() => { updateScroll(); }, [children]);

    const scroll = (dir) => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        dragStartX.current = e.clientX;
        scrollStartX.current = scrollRef.current.scrollLeft;
        e.preventDefault();
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStartX.current;
        scrollRef.current.scrollLeft = scrollStartX.current - dx;
    };

    const handleMouseUp = () => { setIsDragging(false); };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging]);

    return (
        <div className={`relative group ${className}`}>
            {/* Left arrow */}
            {canScrollLeft && (
                <button
                    onClick={() => scroll(-1)}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg opacity-0 group-hover:opacity-100"
                >
                    ‹
                </button>
            )}

            {/* Right arrow */}
            {canScrollRight && (
                <button
                    onClick={() => scroll(1)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg opacity-0 group-hover:opacity-100"
                >
                    ›
                </button>
            )}

            {/* Scroll container */}
            <div
                ref={scrollRef}
                onScroll={updateScroll}
                onMouseDown={handleMouseDown}
                className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 scroll-smooth"
                style={{
                    cursor: isDragging ? 'grabbing' : 'grab',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    WebkitOverflowScrolling: 'touch',
                }}
            >
                {children}
            </div>

            {/* Progress bar */}
            <div className="mt-6 flex justify-center">
                <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-200"
                        style={{ width: `${Math.max(15, progress * 100)}%` }}
                    />
                </div>
            </div>

            <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
        </div>
    );
};

export default HorizontalScroller;
