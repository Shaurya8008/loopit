import React, { useState } from 'react';
import { Building2, Leaf, Shield, BarChart3, FileText, Award, ArrowRight, Check, X, Send, Star, Globe2, TrendingUp, CircleDollarSign } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import FloatingParticles from '../components/FloatingParticles';
import { useT } from '../utils/theme';

const TIERS = [
    { name: 'Bronze', credits: '1,000', price: '₹2,500', color: '#cd7f32', features: ['Monthly impact report', 'LoopIt Partner badge', 'Email support'] },
    { name: 'Silver', credits: '5,000', price: '₹10,000', color: '#94a3b8', popular: true, features: ['All Bronze features', 'Co-branded reports', 'Priority support', 'ESG dashboard'] },
    { name: 'Gold', credits: '20,000', price: '₹35,000', color: '#facc15', features: ['All Silver features', 'Real-time dashboard', 'Tax benefit docs', 'PR co-marketing', 'Dedicated manager'] },
    { name: 'Platinum', credits: 'Custom', price: 'Contact Us', color: '#a78bfa', features: ['All Gold features', 'Custom integrations', 'On-site events', 'Board presentations', 'Multi-year discounts'] },
];

const DEMO_PARTNERS = [
    { name: 'TataChem', initial: 'TC', credits: 12500, kgFunded: 8200, color: '#1e40af', since: '2025' },
    { name: 'Infosys Green', initial: 'IG', credits: 45000, kgFunded: 28000, color: '#047857', since: '2024' },
    { name: 'Wipro Earth', initial: 'WE', credits: 8900, kgFunded: 5400, color: '#7c3aed', since: '2025' },
    { name: 'Zomato Zero', initial: 'ZZ', credits: 22000, kgFunded: 14500, color: '#dc2626', since: '2025' },
    { name: 'HDFC Sustain', initial: 'HS', credits: 35000, kgFunded: 22000, color: '#0369a1', since: '2024' },
    { name: 'Mahindra Rise', initial: 'MR', credits: 18000, kgFunded: 11200, color: '#b91c1c', since: '2025' },
];

const BENEFITS = [
    { icon: Shield, title: 'ESG Compliance', desc: 'Get verified documentation for your ESG reports and regulatory compliance' },
    { icon: BarChart3, title: 'Real-time Dashboard', desc: 'Track your funded waste recycling impact with live data and analytics' },
    { icon: FileText, title: 'Co-branded Reports', desc: 'Professional sustainability reports with your company branding' },
    { icon: CircleDollarSign, title: 'Tax Benefits', desc: 'Qualify for CSR tax deductions under Section 135 of Companies Act' },
    { icon: Award, title: 'Partner Badge', desc: 'Display the LoopIt Sustainability Partner badge on your website' },
];

const CorporatePartners = () => {
    const { isDark, t } = useT();
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ company: '', contact: '', email: '', phone: '', budget: '' });
    const [submitted, setSubmitted] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await fetch(`${API_URL}/api/partner-inquiries`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ companyName: form.company, contactPerson: form.contact, email: form.email, phone: form.phone, monthlyBudget: form.budget, status: 'new' }),
            });
        } catch (err) { console.warn('Could not save inquiry:', err); }
        setSubmitted(true);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Hero */}
            <ScrollReveal>
                <div className={`relative rounded-3xl border overflow-hidden p-8 md:p-12 ${t('bg-gradient-to-br from-emerald-900/30 via-teal-900/20 to-transparent border-emerald-500/10', 'bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-emerald-200')}`}>
                    {isDark && <FloatingParticles particleCount={25} particleSize={1} particleOpacity={0.1} particleColor="#34d399" />}
                    <div className="relative z-10 max-w-2xl">
                        <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest mb-4 border ${t('bg-white/5 border-white/10 text-emerald-300', 'bg-emerald-50 border-emerald-200 text-emerald-700')}`}>
                            <Building2 size={12} /> Corporate Partnerships
                        </div>
                        <h1 className={`text-3xl md:text-4xl font-black tracking-tight leading-tight ${t('text-white', 'text-stone-900')}`}>Partner with Loop<span className="text-teal-500">It</span></h1>
                        <p className={`text-lg font-medium mt-4 leading-relaxed ${t('text-white/50', 'text-stone-600')}`}>Offset your carbon footprint by funding real waste recycling in India. Get verified ESG reports and measurable impact.</p>
                        <button onClick={() => setShowForm(true)}
                            className="mt-6 px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-xl shadow-emerald-500/25 hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center gap-2">
                            Become a Partner <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </ScrollReveal>

            {/* How it Works */}
            <ScrollReveal>
                <div className="text-center mb-2">
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>How It Works</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { step: '01', title: 'Buy Carbon Credits', desc: 'Your company purchases credits at transparent rates. Choose monthly plans or custom volumes.', icon: CircleDollarSign, color: 'from-emerald-500 to-green-600' },
                        { step: '02', title: 'Fund Waste Recyclers', desc: 'Your credits directly fund waste collection, recycling, and composting across India.', icon: Leaf, color: 'from-cyan-500 to-teal-600' },
                        { step: '03', title: 'Get Impact Reports', desc: 'Receive certified impact reports with exact kg diverted, CO₂ saved, and communities helped.', icon: FileText, color: 'from-violet-500 to-purple-600' },
                    ].map((s, i) => (
                        <ScrollReveal key={i} delay={i * 100}>
                            <div className={`p-6 rounded-3xl border text-center space-y-3 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <div className={`w-12 h-12 bg-gradient-to-br ${s.color} rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg`}><s.icon size={20} /></div>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${t('text-white/20', 'text-stone-300')}`}>Step {s.step}</span>
                                <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{s.title}</h3>
                                <p className={`text-xs font-medium leading-relaxed ${t('text-white/40', 'text-stone-500')}`}>{s.desc}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </ScrollReveal>

            {/* Benefits */}
            <ScrollReveal>
                <h2 className={`text-2xl font-black mb-4 ${t('text-white', 'text-stone-900')}`}>Partner Benefits</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {BENEFITS.map((b, i) => (
                        <div key={i} className={`p-5 rounded-2xl border flex items-start gap-3 transition-all hover:scale-[1.01] ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]', 'bg-white border-stone-200 hover:shadow-md')}`}>
                            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white flex-shrink-0"><b.icon size={16} /></div>
                            <div>
                                <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{b.title}</p>
                                <p className={`text-[11px] font-medium mt-1 ${t('text-white/30', 'text-stone-400')}`}>{b.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollReveal>

            {/* Pricing Tiers */}
            <ScrollReveal>
                <h2 className={`text-2xl font-black mb-4 ${t('text-white', 'text-stone-900')}`}>Partnership Tiers</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    {TIERS.map((tier, i) => (
                        <ScrollReveal key={i} delay={i * 80}>
                            <div className={`relative p-5 rounded-3xl border transition-all hover:scale-[1.01] ${tier.popular ? t('bg-gradient-to-b from-emerald-900/20 to-transparent border-emerald-500/20 shadow-xl shadow-emerald-500/5', 'bg-gradient-to-b from-emerald-50 to-white border-emerald-300 shadow-lg') : t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                {tier.popular && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase tracking-widest px-3 py-1 bg-emerald-500 text-white rounded-full">Most Popular</span>}
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-black mb-3 shadow-lg" style={{ background: `linear-gradient(135deg, ${tier.color}, ${tier.color}cc)` }}>{tier.name.charAt(0)}</div>
                                <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{tier.name}</h3>
                                <p className={`text-2xl font-black mt-2 ${t('text-white', 'text-stone-900')}`}>{tier.price}<span className={`text-xs font-medium ${t('text-white/30', 'text-stone-400')}`}>/month</span></p>
                                <p className={`text-[10px] font-bold mt-1 ${t('text-white/30', 'text-stone-400')}`}>{tier.credits} credits/month</p>
                                <ul className="mt-4 space-y-2">
                                    {tier.features.map((f, fi) => (
                                        <li key={fi} className="flex items-center gap-2">
                                            <Check size={12} className="text-emerald-400 flex-shrink-0" />
                                            <span className={`text-[11px] font-medium ${t('text-white/40', 'text-stone-500')}`}>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button onClick={() => setShowForm(true)}
                                    className={`w-full mt-4 py-2.5 rounded-xl text-xs font-bold transition-all ${tier.popular ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg' : t('bg-white/5 text-white/40 hover:bg-white/10', 'bg-stone-100 text-stone-600 hover:bg-stone-200')}`}>
                                    Get Started
                                </button>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </ScrollReveal>

            {/* Current Partners */}
            <ScrollReveal>
                <h2 className={`text-2xl font-black mb-4 ${t('text-white', 'text-stone-900')}`}>Our Partners 🏢</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {DEMO_PARTNERS.map((p, i) => (
                        <div key={i} className={`p-5 rounded-2xl border transition-all hover:scale-[1.01] ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]', 'bg-white border-stone-200 hover:shadow-md')}`}>
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-black shadow-lg" style={{ backgroundColor: p.color }}>{p.initial}</div>
                                <div>
                                    <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{p.name}</p>
                                    <p className={`text-[10px] font-medium ${t('text-white/20', 'text-stone-400')}`}>Since {p.since}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                                <div><p className="text-lg font-black text-emerald-400">{(p.credits / 1000).toFixed(1)}k</p><p className={`text-[8px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Credits</p></div>
                                <div><p className="text-lg font-black text-teal-400">{(p.kgFunded / 1000).toFixed(1)}k</p><p className={`text-[8px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>KG Funded</p></div>
                            </div>
                            <button className={`w-full mt-3 py-2 rounded-xl text-[10px] font-bold transition-colors ${t('bg-white/5 text-white/30 hover:bg-white/10', 'bg-stone-50 text-stone-500 hover:bg-stone-100')}`}>View Impact Report</button>
                        </div>
                    ))}
                </div>
            </ScrollReveal>

            {/* Contact Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowForm(false)}>
                    <div className={`w-full max-w-md rounded-3xl border p-6 space-y-4 animate-fade-in ${t('bg-stone-900 border-white/10', 'bg-white border-stone-200 shadow-2xl')}`} onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between">
                            <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Become a Partner</h3>
                            <button onClick={() => setShowForm(false)} className={`p-2 rounded-lg ${t('hover:bg-white/10 text-white/40', 'hover:bg-stone-100 text-stone-400')}`}><X size={18} /></button>
                        </div>
                        {submitted ? (
                            <div className="text-center py-8 space-y-3">
                                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto"><Check size={32} className="text-emerald-400" /></div>
                                <p className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Thank You! 🎉</p>
                                <p className={`text-sm ${t('text-white/40', 'text-stone-500')}`}>We'll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-3">
                                {[{ key: 'company', label: 'Company Name', type: 'text' }, { key: 'contact', label: 'Contact Person', type: 'text' }, { key: 'email', label: 'Email', type: 'email' }, { key: 'phone', label: 'Phone', type: 'tel' }, { key: 'budget', label: 'Monthly Budget (₹)', type: 'text' }].map(f => (
                                    <div key={f.key}>
                                        <label className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>{f.label}</label>
                                        <input type={f.type} required value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                                            className={`w-full mt-1 px-4 py-2.5 rounded-xl border text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/30 ${t('bg-white/5 border-white/10 text-white', 'bg-stone-50 border-stone-200')}`} />
                                    </div>
                                ))}
                                <button type="submit" className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2">
                                    <Send size={16} /> Submit Interest
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CorporatePartners;
