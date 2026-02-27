import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react';

/**
 * GridHoverEffect — Pure React recreation of the Framer PixelHoverGrid.
 * Creates a grid of cells that light up with random colors when hovered.
 */
const GridHoverEffect = ({
    gridSize = 16,
    colors = ['#4ade80', '#16a34a', '#a3e635', '#14b8a6'],
    bgColor = 'transparent',
    borderColor = 'rgba(255,255,255,0.04)',
    className = '',
}) => {
    const [activeCells, setActiveCells] = useState({});
    const containerRef = useRef(null);
    const [dims, setDims] = useState({ w: 0, h: 0 });

    useEffect(() => {
        if (!containerRef.current) return;
        const update = () => {
            if (containerRef.current) {
                const r = containerRef.current.getBoundingClientRect();
                setDims({ w: r.width, h: r.height });
            }
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    const cellSize = dims.w > 0 ? Math.max(dims.w / gridSize, 10) : 30;
    const cols = Math.ceil(dims.w / cellSize);
    const rows = Math.ceil(dims.h / cellSize);

    const handleMouseMove = useCallback((e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const col = Math.floor(x / cellSize);
        const row = Math.floor(y / cellSize);
        const id = `${row}-${col}`;

        setActiveCells(prev => {
            if (prev[id]) return prev;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const next = { ...prev, [id]: color };

            // Auto-remove after animation
            setTimeout(() => {
                setActiveCells(p => {
                    const n = { ...p };
                    delete n[id];
                    return n;
                });
            }, 800);

            return next;
        });
    }, [cellSize, colors]);

    const cells = useMemo(() => {
        const arr = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                arr.push({ r, c, id: `${r}-${c}` });
            }
        }
        return arr;
    }, [rows, cols]);

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className={`absolute inset-0 overflow-hidden ${className}`}
            style={{ backgroundColor: bgColor }}
        >
            {cells.map(cell => {
                const isActive = !!activeCells[cell.id];
                return (
                    <div
                        key={cell.id}
                        style={{
                            position: 'absolute',
                            left: cell.c * cellSize,
                            top: cell.r * cellSize,
                            width: cellSize,
                            height: cellSize,
                            border: `1px solid ${borderColor}`,
                            backgroundColor: isActive ? activeCells[cell.id] : 'transparent',
                            opacity: isActive ? 0.35 : 0,
                            transition: isActive
                                ? 'background-color 0.1s ease-out, opacity 0.1s ease-out'
                                : 'background-color 0.6s ease-out, opacity 0.8s ease-out',
                        }}
                    />
                );
            })}
        </div>
    );
};

export default GridHoverEffect;
