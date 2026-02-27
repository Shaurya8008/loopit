import React, { useState, useRef, useCallback } from 'react';

/**
 * DockNav — macOS-style dock navigation with magnification on hover.
 * Items scale up smoothly when hovered, neighbors also scale slightly.
 * Recreates Framer Dock interaction pattern.
 */
const DockNav = ({ items = [], className = '' }) => {
    const [hoveredIndex, setHoveredIndex] = useState(-1);
    const [mouseX, setMouseX] = useState(-1);
    const dockRef = useRef(null);

    const handleMouseMove = useCallback((e) => {
        if (!dockRef.current) return;
        const rect = dockRef.current.getBoundingClientRect();
        setMouseX(e.clientX - rect.left);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setHoveredIndex(-1);
        setMouseX(-1);
    }, []);

    const getScale = (index) => {
        if (mouseX < 0) return 1;
        if (!dockRef.current) return 1;

        const itemEls = dockRef.current.children;
        if (!itemEls[index]) return 1;
        const itemRect = itemEls[index].getBoundingClientRect();
        const dockRect = dockRef.current.getBoundingClientRect();
        const itemCenterX = itemRect.left - dockRect.left + itemRect.width / 2;

        const distance = Math.abs(mouseX - itemCenterX);
        const maxDist = 120;
        if (distance > maxDist) return 1;

        const proximity = 1 - distance / maxDist;
        return 1 + proximity * 0.55; // max 1.55x scale
    };

    return (
        <div
            className={`inline-flex items-end ${className}`}
            style={{ gap: 0 }}
        >
            <div className="relative">
                {/* Dock background */}
                <div className="absolute -inset-x-3 -inset-y-2 bg-stone-900/80 backdrop-blur-xl rounded-2xl border border-stone-700/40 shadow-2xl -z-10" />

                <div
                    ref={dockRef}
                    className="flex items-end gap-1 px-3 py-2"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    {items.map((item, i) => {
                        const scale = getScale(i);
                        const isHovered = hoveredIndex === i;
                        return (
                            <div
                                key={i}
                                className="relative flex flex-col items-center"
                                onMouseEnter={() => setHoveredIndex(i)}
                                style={{ transformOrigin: 'bottom center' }}
                            >
                                {/* Tooltip */}
                                <div
                                    className="absolute -top-10 left-1/2 -translate-x-1/2 bg-stone-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-xl border border-stone-700/50 pointer-events-none"
                                    style={{
                                        opacity: isHovered ? 1 : 0,
                                        transform: `translateY(${isHovered ? '0' : '4px'})`,
                                        transition: 'opacity 0.15s, transform 0.15s',
                                    }}
                                >
                                    {item.label}
                                </div>

                                <button
                                    onClick={item.onClick}
                                    className="flex items-center justify-center rounded-xl transition-colors cursor-pointer"
                                    style={{
                                        width: 44 * scale,
                                        height: 44 * scale,
                                        backgroundColor: isHovered ? (item.activeColor || '#16a34a') : 'rgba(255,255,255,0.06)',
                                        color: isHovered ? '#fff' : '#a8a29e',
                                        transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                        borderRadius: 12 * scale,
                                        boxShadow: isHovered ? `0 4px 20px ${item.activeColor || '#16a34a'}40` : 'none',
                                    }}
                                >
                                    {item.icon && <item.icon size={18 * Math.min(scale, 1.3)} />}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default DockNav;
