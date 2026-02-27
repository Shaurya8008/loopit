import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useUser, useClerk, useAuth as useClerkAuth } from '@clerk/clerk-react';
import { useToast } from './ToastContext';

/**
 * AuthContext — bridges Clerk auth with app state.
 * Clerk is configured → real auth with Google, Email, Phone
 */

const AuthContext = createContext();
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const ROLE_DASHBOARDS = {
    seller: '/seller/list',
    recycler: '/recycler/feed',
    buyer: '/marketplace',
    ngo: '/ngo',
};

export const AuthProvider = ({ children }) => {
    const { isLoaded: clerkLoaded, isSignedIn: clerkSignedIn } = useClerkAuth();
    const { user: clerkUser } = useUser();
    const { signOut: clerkSignOut } = useClerk();

    const [role, setRole] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const { addToast } = useToast();

    // Sync role from localStorage or Clerk metadata
    useEffect(() => {
        if (clerkLoaded) {
            if (clerkSignedIn && clerkUser) {
                // Try to get role from Clerk publicMetadata first, then localStorage
                const clerkRole = clerkUser.publicMetadata?.role;
                const savedRole = localStorage.getItem('loopit-role');
                setRole(clerkRole || savedRole || null);
            } else {
                setRole(null);
                localStorage.removeItem('loopit-role');
            }
            setIsLoaded(true);
        }
    }, [clerkLoaded, clerkSignedIn, clerkUser]);

    // Build user object from Clerk data
    const user = clerkSignedIn && clerkUser ? {
        uid: clerkUser.id,
        name: clerkUser.fullName || clerkUser.firstName || 'User',
        email: clerkUser.primaryEmailAddress?.emailAddress || '',
        phone: clerkUser.primaryPhoneNumber?.phoneNumber || '',
        avatar: clerkUser.imageUrl || '',
        role: role,
        location: clerkUser.publicMetadata?.location || localStorage.getItem('loopit-location') || '',
        totalEarnings: clerkUser.publicMetadata?.totalEarnings || 0,
        ecoScore: clerkUser.publicMetadata?.ecoScore || 0,
        streak: clerkUser.publicMetadata?.streak || 0,
        badges: clerkUser.publicMetadata?.badges || [],
        joinedAt: clerkUser.createdAt ? new Date(clerkUser.createdAt) : new Date(),
    } : null;

    const isSignedIn = !!clerkSignedIn;

    // Sign out — clear Clerk session + local state
    const signOut = useCallback(async () => {
        try { await clerkSignOut(); } catch (e) { console.warn('Clerk signOut error:', e); }
        setRole(null);
        localStorage.removeItem('loopit-role');
        localStorage.removeItem('loopit-location');
    }, [clerkSignOut]);

    // Select role — save locally + try MongoDB
    const selectRole = useCallback(async (newRole) => {
        setRole(newRole);
        localStorage.setItem('loopit-role', newRole);

        // Try to save to MongoDB
        if (user) {
            try {
                await fetch(`${API_URL}/api/users`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        clerkId: user.uid,
                        name: user.name,
                        email: user.email,
                        role: newRole,
                        location: user.location || '',
                        ecoScore: 0,
                        badges: [],
                    }),
                });
            } catch (err) {
                console.warn('Could not save user to MongoDB:', err.message);
                addToast('Connection lost. Check your internet.', 'error');
            }
        }
    }, [user, addToast]);

    const updateProfile = useCallback((updates) => {
        if (updates.location) localStorage.setItem('loopit-location', updates.location);
    }, []);

    const getDashboardPath = useCallback(() => {
        return ROLE_DASHBOARDS[role] || '/';
    }, [role]);

    return (
        <AuthContext.Provider value={{
            user, role, isLoaded, isSignedIn,
            signOut, selectRole, updateProfile, getDashboardPath,
            ROLE_DASHBOARDS,
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
