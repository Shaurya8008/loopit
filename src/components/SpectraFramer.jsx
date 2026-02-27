import React, { useEffect, useState } from 'react';

const SpectraFramer = () => {
    const [Component, setComponent] = useState(null);

    useEffect(() => {
        // Dynamically import the framer component avoiding build errors
        import('https://framer.com/m/SpectraNoise-l2Js.js@PswA93ZW5ISUVLr5J1Ed')
            .then((module) => {
                setComponent(() => module.default);
            })
            .catch((err) => {
                console.error("Failed to load Framer component", err);
            });
    }, []);

    if (!Component) return null;

    return (
        <div className="absolute inset-0 z-0 overflow-hidden opacity-30 pointer-events-none mix-blend-screen scale-150 blur-[2px]">
            <Component style={{ width: '100%', height: '100%' }} />
        </div>
    );
};

export default SpectraFramer;
