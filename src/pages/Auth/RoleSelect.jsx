import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Truck, ShoppingBag, Heart, Check, ArrowRight, Sparkles } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../utils/theme';

const ROLES = [
    {
        id: 'seller', label: 'Waste Seller', icon: Leaf,
        desc: 'I want to sell my waste & earn money',
        features: ['List waste items with photos', 'Get offers from recyclers', 'Track earnings & eco impact', 'AI waste scanner included'],
        gradient: 'from-emerald-500 to-green-600', bg: 'from-emerald-900/20 to-green-900/10',
        lightBg: 'from-emerald-50 to-green-50', border: 'border-emerald-500/30', lightBorder: 'border-emerald-300',
    },
    {
        id: 'recycler', label: 'Recycler', icon: Truck,
        desc: 'I collect waste & make recycled products',
        features: ['Browse waste feed near you', 'Bid & pick up waste', 'Create & sell recycled products', 'Carbon credit tracking'],
        gradient: 'from-cyan-500 to-teal-600', bg: 'from-cyan-900/20 to-teal-900/10',
        lightBg: 'from-cyan-50 to-teal-50', border: 'border-cyan-500/30', lightBorder: 'border-cyan-300',
    },
    {
        id: 'buyer', label: 'Buyer', icon: ShoppingBag,
        desc: 'I want to buy eco-friendly products',
        features: ['Browse recycled products', 'Support sustainable creators', 'Track your eco footprint', 'Earn green badges'],
        gradient: 'from-violet-500 to-purple-600', bg: 'from-violet-900/20 to-purple-900/10',
        lightBg: 'from-violet-50 to-purple-50', border: 'border-violet-500/30', lightBorder: 'border-violet-300',
    },
    {
        id: 'ngo', label: 'NGO / Charity', icon: Heart,
        desc: 'We help communities with donations',
        features: ['Claim unsold donated items', 'Track community impact', 'Coordinate waste drives', 'Generate impact reports'],
        gradient: 'from-rose-500 to-pink-600', bg: 'from-rose-900/20 to-pink-900/10',
        lightBg: 'from-rose-50 to-pink-50', border: 'border-rose-500/30', lightBorder: 'border-rose-300',
    },
];

const RoleSelect = () => {
    const { selectRole, isSignedIn, role: currentRole, ROLE_DASHBOARDS } = useAuth();
    const { isDark, t } = useT();
    const navigate = useNavigate();
    const [selected, setSelected] = useState(null);
    const [saving, setSaving] = useState(false);

    // If already has role, redirect to dashboard
    if (currentRole && isSignedIn && !saving) {
        navigate(ROLE_DASHBOARDS[currentRole] || '/');
        return null;
    }

    const handleSelect = async (roleId) => {
        setSelected(roleId);
        setSaving(true);
        await selectRole(roleId);
        setTimeout(() => {
            navigate(ROLE_DASHBOARDS[roleId] || '/');
        }, 400);
    };

    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center relative py-8">
            {isDark && <FloatingParticles particleCount={30} particleSize={1} particleOpacity={0.15} particleColor="#34d399" mouseGravity="repel" mouseInfluence={60} />}

            <ScrollReveal>
                <div className="text-center mb-10">
                    <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest mb-4 border ${t('bg-white/5 border-white/10 text-emerald-300', 'bg-emerald-50 border-emerald-200 text-emerald-700')}`}>
                        <Sparkles size={12} /> Almost There
                    </div>
                    <h1 className={`text-3xl md:text-4xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>What brings you to Loop<span className="text-teal-500">It</span>?</h1>
                    <p className={`mt-3 text-sm font-medium max-w-md mx-auto ${t('text-white/40', 'text-stone-500')}`}>Choose your role to personalize your experience. You can always change this later in settings.</p>
                </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl px-4">
                {ROLES.map((r, i) => {
                    const isSelected = selected === r.id;
                    return (
                        <ScrollReveal key={r.id} delay={i * 100}>
                            <button onClick={() => !saving && handleSelect(r.id)}
                                disabled={saving && !isSelected}
                                className={`w-full text-left p-6 rounded-3xl border transition-all duration-300 ${isSelected
                                        ? t(`bg-gradient-to-br ${r.bg} ${r.border} scale-[1.02] shadow-2xl`, `bg-gradient-to-br ${r.lightBg} ${r.lightBorder} scale-[1.02] shadow-xl`)
                                        : t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:scale-[1.01]', 'bg-white border-stone-200 hover:shadow-lg hover:scale-[1.01]')
                                    } ${saving && !isSelected ? 'opacity-40 pointer-events-none' : ''}`}>

                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 bg-gradient-to-br ${r.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0 ${isSelected ? 'animate-pulse' : ''}`}>
                                        {isSelected && saving ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <r.icon size={20} />}
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{r.label}</h3>
                                        <p className={`text-xs font-medium mt-1 ${t('text-white/40', 'text-stone-500')}`}>{r.desc}</p>

                                        <ul className="mt-4 space-y-2">
                                            {r.features.map((f, fi) => (
                                                <li key={fi} className="flex items-center gap-2">
                                                    <Check size={12} className={`flex-shrink-0 ${isSelected ? 'text-emerald-400' : t('text-white/20', 'text-stone-300')}`} />
                                                    <span className={`text-[11px] font-medium ${t('text-white/50', 'text-stone-500')}`}>{f}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className={`mt-5 py-2.5 rounded-xl text-center text-sm font-bold transition-all ${isSelected
                                        ? `bg-gradient-to-r ${r.gradient} text-white shadow-lg`
                                        : t('bg-white/5 text-white/40 group-hover:bg-white/10', 'bg-stone-100 text-stone-500')}`}>
                                    {isSelected && saving ? 'Setting up your account...' : `Select ${r.label}`}
                                </div>
                            </button>
                        </ScrollReveal>
                    );
                })}
            </div>
        </div>
    );
};

export default RoleSelect;
