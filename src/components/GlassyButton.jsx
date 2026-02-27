import React from 'react';

/**
 * Glassy Button — CSS-only recreation of the Framer Glassy Button.
 * Features: layered gradients, inset shadows, bloom on hover, press scale.
 * Adapted to LoopIt's green theme instead of Framer's grey.
 */
const GlassyButton = ({
    children,
    onClick,
    variant = 'primary', // primary | secondary | outline
    size = 'md',         // sm | md | lg
    className = '',
    disabled = false,
    icon: Icon,
}) => {
    const sizes = {
        sm: 'px-5 py-2.5 text-sm gap-2',
        md: 'px-7 py-3.5 text-base gap-2.5',
        lg: 'px-10 py-5 text-lg gap-3',
    };

    const variants = {
        primary: `
      bg-gradient-to-b from-green-500 via-green-600 to-green-800
      text-white font-bold
      shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_-1px_0_0_rgba(0,0,0,0.3)_inset,0_4px_16px_-4px_rgba(20,83,45,0.5),0_8px_32px_-8px_rgba(20,83,45,0.3)]
      hover:shadow-[0_1px_0_0_rgba(255,255,255,0.2)_inset,0_-1px_0_0_rgba(0,0,0,0.2)_inset,0_8px_24px_-4px_rgba(20,83,45,0.6),0_16px_48px_-8px_rgba(20,83,45,0.3)]
      hover:from-green-400 hover:via-green-500 hover:to-green-700
      active:from-green-600 active:via-green-700 active:to-green-900
      active:shadow-[0_1px_2px_0_rgba(0,0,0,0.3)_inset]
      active:scale-[0.97]
    `,
        secondary: `
      bg-gradient-to-b from-white via-stone-50 to-stone-100
      text-stone-800 font-bold
      shadow-[0_1px_0_0_rgba(255,255,255,0.9)_inset,0_-1px_0_0_rgba(0,0,0,0.05)_inset,0_2px_8px_-2px_rgba(0,0,0,0.08),0_4px_16px_-4px_rgba(0,0,0,0.06)]
      hover:shadow-[0_1px_0_0_rgba(255,255,255,1)_inset,0_-1px_0_0_rgba(0,0,0,0.05)_inset,0_4px_16px_-4px_rgba(0,0,0,0.12),0_8px_32px_-8px_rgba(0,0,0,0.08)]
      hover:from-white hover:to-stone-50
      active:from-stone-100 active:to-stone-200
      active:shadow-[0_1px_2px_0_rgba(0,0,0,0.1)_inset]
      active:scale-[0.97]
    `,
        outline: `
      bg-transparent border-2 border-green-600/30
      text-green-700 font-bold
      backdrop-blur-sm
      hover:bg-green-50/50 hover:border-green-600/60
      active:bg-green-100/50 active:scale-[0.97]
    `,
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`
        relative inline-flex items-center justify-center
        rounded-2xl overflow-hidden
        cursor-pointer select-none
        transition-all duration-300 ease-out
        ${sizes[size]}
        ${variants[variant]}
        ${disabled ? 'opacity-40 cursor-not-allowed saturate-0' : ''}
        ${className}
      `}
        >
            {/* Top highlight line */}
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

            {Icon && <Icon size={size === 'lg' ? 22 : size === 'sm' ? 16 : 18} />}
            {children}
        </button>
    );
};

export default GlassyButton;
