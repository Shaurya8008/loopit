import React, { createContext, useContext, useState } from 'react';

/**
 * Data provider — starts empty, populated by live user actions only.
 * Works alongside AuthContext for user info.
 */

const DemoContext = createContext();

export const DemoProvider = ({ children }) => {
    const [wasteListings, setWasteListings] = useState([]);
    const [products, setProducts] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [impactStats, setImpactStats] = useState({
        totalWasteKg: 0,
        totalProductsMade: 0,
        totalEarned: 0,
        totalDonated: 0,
        co2Saved: 0,
    });

    React.useEffect(() => {
        // Simulate network loading
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const addWasteListing = (listing) => {
        const newListing = { ...listing, id: `w_${Date.now()}` };
        setWasteListings(prev => [newListing, ...prev]);
        // Update impact stats
        const qty = parseFloat(listing.quantity) || 0;
        if (qty > 0) {
            setImpactStats(prev => ({
                ...prev,
                totalWasteKg: prev.totalWasteKg + qty,
                co2Saved: prev.co2Saved + Math.round(qty * 0.5),
            }));
        }
    };

    const addProduct = (product) => {
        const newProduct = { ...product, id: `p_${Date.now()}` };
        setProducts(prev => [newProduct, ...prev]);
        setImpactStats(prev => ({
            ...prev,
            totalProductsMade: prev.totalProductsMade + 1,
        }));
    };

    const addNotification = (userId, message, type, relatedId) => {
        setNotifications(prev => [{ id: `n_${Date.now()}`, userId, message, type, relatedId, isRead: false, createdAt: new Date() }, ...prev]);
    };

    const sellToFMCG = (productId, fmcgPrice) => {
        setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'sold_fmcg', fmcgPrice } : p));
        const product = products.find(p => p.id === productId);
        if (product) {
            addNotification(product.recyclerId, `Your "${product.productName}" was sold to FMCG partner for ₹${fmcgPrice}`, 'fmcg_sold', productId);
            setImpactStats(prev => ({
                ...prev,
                totalEarned: prev.totalEarned + fmcgPrice,
            }));
        }
    };

    const value = {
        wasteListings, setWasteListings, addWasteListing,
        products, setProducts, addProduct,
        notifications, setNotifications, addNotification,
        impactStats, setImpactStats,
        sellToFMCG,
        isLoading, error,
    };

    return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
};

export const useDemo = () => {
    const ctx = useContext(DemoContext);
    if (!ctx) throw new Error('useDemo must be used within DemoProvider');
    return ctx;
};
