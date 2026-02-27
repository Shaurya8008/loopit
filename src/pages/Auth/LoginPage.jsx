import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SignIn } from '@clerk/clerk-react';
import { Recycle, Leaf, Truck, ShoppingBag, Heart } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../utils/theme';

const ROLES = [
    { id: 'seller', label: 'Waste Seller', desc: 'Sell waste & earn money', icon: Leaf, gradient: 'from-emerald-500 to-green-600', glow: 'shadow-emerald-500/20' },
    { id: 'recycler', label: 'Recycler', desc: 'Collect & create products', icon: Truck, gradient: 'from-cyan-500 to-teal-600', glow: 'shadow-cyan-500/20' },
    { id: 'buyer', label: 'Buyer', desc: 'Buy eco-friendly products', icon: ShoppingBag, gradient: 'from-violet-500 to-purple-600', glow: 'shadow-violet-500/20' },
    { id: 'ngo', label: 'NGO', desc: 'Help communities', icon: Heart, gradient: 'from-rose-500 to-pink-600', glow: 'shadow-rose-500/20' },
];

const LoginPage = () => {
    const { isSignedIn, role } = useAuth();
    const { isDark, t } = useT();
    const navigate = useNavigate();

    // If already signed in, redirect
    if (isSignedIn && role) {
        navigate(role === 'seller' ? '/seller/list' : role === 'recycler' ? '/recycler/feed' : role === 'buyer' ? '/marketplace' : '/ngo');
        return null;
    }
    if (isSignedIn && !role) {
        navigate('/role-select');
        return null;
    }

    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center relative py-8">
            {isDark && <FloatingParticles particleCount={40} particleSize={1} particleOpacity={0.2} particleColor="#34d399" mouseGravity="repel" mouseInfluence={60} />}

            <ScrollReveal>
                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-emerald-500/30">
                        <Recycle size={28} />
                    </div>
                    <h1 className={`text-2xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Welcome to Loop<span className="text-teal-500">It</span></h1>
                    <p className={`text-sm font-medium mt-2 ${t('text-white/40', 'text-stone-500')}`}>Sign in to join the circular economy</p>
                </div>
            </ScrollReveal>

            {/* Clerk SignIn Component */}
            <ScrollReveal delay={100}>
                <div className="flex justify-center">
                    <SignIn
                        routing="hash"
                        afterSignInUrl="/role-select"
                        afterSignUpUrl="/role-select"
                        appearance={{
                            elements: {
                                rootBox: 'w-full max-w-md',
                                card: `rounded-3xl shadow-2xl border ${isDark ? 'bg-stone-900 border-white/10' : 'bg-white border-stone-200'}`,
                                headerTitle: `font-black ${isDark ? 'text-white' : 'text-stone-900'}`,
                                headerSubtitle: `${isDark ? 'text-white/40' : 'text-stone-500'}`,
                                formFieldLabel: `text-xs font-bold ${isDark ? 'text-white/50' : 'text-stone-600'}`,
                                formFieldInput: `rounded-xl border ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-stone-50 border-stone-200'}`,
                                formButtonPrimary: 'bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl font-bold shadow-lg hover:shadow-xl',
                                socialButtonsBlockButton: `rounded-xl border font-bold ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-white border-stone-200 hover:bg-stone-50'}`,
                                footerActionLink: 'text-emerald-500 font-bold',
                                dividerLine: isDark ? 'bg-white/10' : 'bg-stone-200',
                                dividerText: `text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/20' : 'text-stone-400'}`,
                            },
                        }}
                    />
                </div>
            </ScrollReveal>

            {/* Role Preview Cards */}
            <ScrollReveal delay={200}>
                <div className="mt-8 w-full max-w-md px-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`flex-grow h-px ${t('bg-white/5', 'bg-stone-200')}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Join as</span>
                        <div className={`flex-grow h-px ${t('bg-white/5', 'bg-stone-200')}`} />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                        {ROLES.map(r => (
                            <div key={r.id} className={`p-3.5 rounded-2xl border ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <div className={`w-8 h-8 bg-gradient-to-br ${r.gradient} rounded-lg flex items-center justify-center text-white mb-2 shadow-md`}>
                                    <r.icon size={14} />
                                </div>
                                <p className={`text-xs font-black ${t('text-white', 'text-stone-900')}`}>{r.label}</p>
                                <p className={`text-[10px] font-medium mt-0.5 ${t('text-white/25', 'text-stone-400')}`}>{r.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
};

export default LoginPage;
