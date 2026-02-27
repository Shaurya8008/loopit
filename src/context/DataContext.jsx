import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const { user } = useAuth();
    const [wasteListings, setWasteListings] = useState(() => JSON.parse(localStorage.getItem('loopit_waste')) || []);
    const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('loopit_products')) || []);
    const [notifications, setNotifications] = useState(() => JSON.parse(localStorage.getItem('loopit_notifs')) || []);
    const [impactStats, setImpactStats] = useState(() => JSON.parse(localStorage.getItem('loopit_stats')) || {
        totalWasteKg: 0, totalProductsMade: 0, totalEarned: 0, totalDonated: 0, co2Saved: 0,
    });

    // Sync to localStorage
    useEffect(() => {
        localStorage.setItem('loopit_waste', JSON.stringify(wasteListings));
        localStorage.setItem('loopit_products', JSON.stringify(products));
        localStorage.setItem('loopit_notifs', JSON.stringify(notifications));
        localStorage.setItem('loopit_stats', JSON.stringify(impactStats));
    }, [wasteListings, products, notifications, impactStats]);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    const fetchData = async () => {
        try {
            const [wRes, pRes, iRes] = await Promise.all([
                fetch(`${API_URL}/api/waste`),
                fetch(`${API_URL}/api/products`),
                fetch(`${API_URL}/api/impact`),
            ]);

            if (wRes.ok) setWasteListings(await wRes.json());
            if (pRes.ok) setProducts(await pRes.json());
            if (iRes.ok) setImpactStats(await iRes.json());

            if (user?.uid) {
                const nRes = await fetch(`${API_URL}/api/notifications/${user.uid}`);
                if (nRes.ok) setNotifications(await nRes.json());
            }
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [user?.uid]);

    const addWasteListing = async (listing) => {
        const tempId = `w_${Date.now()}`;
        const newListing = { ...listing, _id: tempId, id: tempId };

        // Optimistic update
        setWasteListings(prev => [newListing, ...prev]);

        try {
            const res = await fetch(`${API_URL}/api/waste`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(listing)
            });
            if (res.ok) {
                const saved = await res.json();
                setWasteListings(prev => prev.map(w => w._id === tempId ? saved : w));
                fetchData(); // refresh impact stats
                return saved;
            }
        } catch (err) {
            console.warn("Backend not reached, using local state:", err.message);
            // We already added it optimistically, so it stays in memory
        }
        return newListing;
    };

    const updateWasteListing = async (id, updates) => {
        try {
            const res = await fetch(`${API_URL}/api/waste/${id}`, {
                method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updates)
            });
            if (res.ok) {
                const updated = await res.json();
                setWasteListings(prev => prev.map(w => w._id === id ? updated : w));
                fetchData(); // refresh stats in case of status change
                return updated;
            }
        } catch (err) { console.error(err); }
    };

    const addProduct = async (product) => {
        const tempId = `p_${Date.now()}`;
        const newProd = { ...product, _id: tempId, id: tempId };

        // Optimistic update
        setProducts(prev => [newProd, ...prev]);

        try {
            const res = await fetch(`${API_URL}/api/products`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            });
            if (res.ok) {
                const saved = await res.json();
                setProducts(prev => prev.map(p => p._id === tempId ? saved : p));
                fetchData();
                return saved;
            }
        } catch (err) {
            console.warn("Backend not reached, using local state:", err.message);
        }
        return newProd;
    };

    const updateProduct = async (id, updates) => {
        try {
            const res = await fetch(`${API_URL}/api/products/${id}`, {
                method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updates)
            });
            if (res.ok) {
                const updated = await res.json();
                setProducts(prev => prev.map(p => p._id === id ? updated : p));
                fetchData();
                return updated;
            }
        } catch (err) { console.error(err); }
    };

    const addNotification = async (userId, message, type, relatedId) => {
        const newNotif = { userId, message, type, relatedId, isRead: false, createdAt: new Date(), _id: `n_${Date.now()}` };
        if (user?.uid === userId) {
            setNotifications(prev => [newNotif, ...prev]);
        }

        try {
            const res = await fetch(`${API_URL}/api/notifications`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, message, type, relatedId })
            });
            if (res.ok && user?.uid === userId) {
                const saved = await res.json();
                setNotifications(prev => prev.map(n => n._id === newNotif._id ? saved : n));
            }
        } catch (err) { console.warn("Backend notification failed:", err.message); }
    };

    const sellToFMCG = async (productId, fmcgPrice) => {
        try {
            const res = await fetch(`${API_URL}/api/fmcg/sell/${productId}`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fmcgPrice })
            });
            if (res.ok) {
                const updated = await res.json();
                setProducts(prev => prev.map(p => p._id === productId ? updated : p));
                fetchData(); // refresh impact stats
                return updated;
            }
        } catch (err) { console.error(err); }
    };

    const value = {
        wasteListings, setWasteListings, addWasteListing, updateWasteListing,
        products, setProducts, addProduct, updateProduct,
        notifications, setNotifications, addNotification,
        impactStats, setImpactStats,
        sellToFMCG,
        refreshData: fetchData
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
    const ctx = useContext(DataContext);
    if (!ctx) throw new Error('useData must be used within DataProvider');
    return ctx;
};
