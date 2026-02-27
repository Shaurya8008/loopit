import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, ShoppingBag, TrendingUp, Hammer, ShoppingCart, Heart, Leaf, Recycle, ArrowRight, Sparkles, Scale, Package, ChevronDown } from 'lucide-react';
import CircularFlow from '../components/CircularFlow';
import FloatingParticles from '../components/FloatingParticles';
import MouseTextEffect from '../components/MouseTextEffect';
import Carousel3D from '../components/Carousel3D';
import HorizontalScroller from '../components/HorizontalScroller';
import ScrollReveal from '../components/ScrollReveal';
import RollingNumberCard from '../components/RollingNumberCard';
import SpectraFramer from '../components/SpectraFramer';
import { useData } from '../context/DataContext';
import { useT } from '../utils/theme';

const Landing = () => {
    const { impactStats } = useData();
    const { isDark, t } = useT();

    const productImages = [
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=300&h=200&fit=crop',
    ];

    const roles = [
        { id: 'seller', label: 'Waste Seller', icon: TrendingUp, desc: 'Sell your household scrap and earn money while saving the earth.', gradient: 'from-emerald-500 to-teal-600', path: '/seller/list' },
        { id: 'recycler', label: 'Recycler / Kabadi', icon: Hammer, desc: 'Collect local waste, upcycle it into products, and build your green business.', gradient: 'from-teal-500 to-cyan-600', path: '/recycler/feed' },
        { id: 'buyer', label: 'Eco Buyer', icon: ShoppingCart, desc: 'Discover unique, high-quality products born from recycled materials.', gradient: 'from-cyan-500 to-sky-600', path: '/marketplace' },
        { id: 'ngo', label: 'NGO / Charity', icon: Heart, desc: 'Receive community donations of unsold upcycled essential products.', gradient: 'from-sky-500 to-indigo-600', path: '/ngo' },
    ];

    const steps = [
        { num: '01', icon: PlusCircle, title: 'List your waste', desc: 'Snap a photo, set weight & type. Local recyclers get notified instantly.', color: '#34d399' },
        { num: '02', icon: Recycle, title: 'Recycler collects & pays', desc: 'A verified recycler picks up your waste and pays you real money.', color: '#22d3ee' },
        { num: '03', icon: Hammer, title: 'Waste becomes product', desc: 'Recyclers transform waste into high-quality upcycled goods.', color: '#a78bfa' },
        { num: '04', icon: ShoppingBag, title: 'Buy back or Marketplace', desc: 'You get first rights to the product, or it goes to the world.', color: '#f472b6' },
    ];

    return (
        <div className="space-y-0">
            {/* ══════════ HERO ══════════ */}
            <section className={`relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 transition-colors duration-300 ${t('', '')}`}>
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-emerald-50 via-white to-stone-50')}`} />
                <div className={`absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] ${t('bg-emerald-900/20', 'bg-emerald-200/40')}`} />
                <div className={`absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-teal-800/15', 'bg-teal-200/30')}`} />

                {/* Framer Spectra injection */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden touch-none" style={{ mixBlendMode: isDark ? 'screen' : 'multiply', opacity: isDark ? 0.6 : 0.8 }}>
                    <SpectraFramer />
                </div>

                <FloatingParticles particleCount={80} particleSize={1.5} particleOpacity={isDark ? 0.4 : 0.3} glowIntensity={isDark ? 15 : 8} movementSpeed={0.2} mouseInfluence={150} particleColor={isDark ? '#5eead4' : '#059669'} mouseGravity="repel" />

                <div className="relative z-10 text-center space-y-10 max-w-5xl mx-auto py-20">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-sm border ${t('bg-white/5 border-white/10 text-teal-300', 'bg-emerald-50 border-emerald-200 text-emerald-700')}`}>
                            <Sparkles size={14} className={t('text-teal-400', 'text-emerald-500')} /> Circular Economy Platform
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <div className="flex justify-center">
                            <MouseTextEffect text="LoopIt" fontSize={120} fontWeight={900} textColor={isDark ? '#ffffff' : '#064e3b'} shadowColor={isDark ? '#5eead4' : '#34d399'} copies={50} shadowScaleFactor={0.015} />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={200}>
                        <p className={`text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed ${t('text-white/50', 'text-stone-500')}`}>
                            Your waste. Someone's treasure. <span className={`font-semibold ${t('text-teal-400', 'text-emerald-600')}`}>Everyone's planet.</span>
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={300}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                            <Link to="/seller/list">
                                <button className="group flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:scale-[1.03] transition-all duration-300">
                                    <PlusCircle size={18} /> Start Selling Waste
                                    <ArrowRight size={16} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                </button>
                            </Link>
                            <Link to="/marketplace">
                                <button className={`flex items-center gap-2.5 px-8 py-4 font-bold rounded-2xl transition-all border ${t('bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-white', 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-stone-800 shadow-sm')}`}>
                                    <ShoppingBag size={18} /> Browse Products
                                </button>
                            </Link>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={500}>
                        <div className="pt-8 animate-bounce"><ChevronDown size={24} className={t('text-white/20', 'text-stone-300')} /></div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ══════════ HOW IT WORKS — HORIZONTAL SCROLLER ══════════ */}
            <section className={`relative py-28 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 overflow-hidden transition-colors ${t('bg-[#0c0c0c]', 'bg-white')}`}>
                <div className={`absolute top-0 right-[-10%] w-[40%] h-[50%] rounded-full blur-[100px] ${t('bg-purple-900/10', 'bg-purple-100/40')}`} />
                <div className={`absolute bottom-0 left-[-10%] w-[40%] h-[40%] rounded-full blur-[80px] ${t('bg-teal-900/10', 'bg-teal-100/30')}`} />

                {isDark && <FloatingParticles particleCount={25} particleSize={1} particleOpacity={0.15} glowIntensity={6} movementSpeed={0.1} particleColor="#a78bfa" mouseGravity="attract" mouseInfluence={80} />}

                <div className="relative z-10 max-w-7xl mx-auto">
                    <ScrollReveal>
                        <div className="text-center space-y-3 mb-16">
                            <p className={`font-semibold text-xs uppercase tracking-[0.2em] ${t('text-purple-400', 'text-purple-600')}`}>The Loop</p>
                            <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>How It Works</h2>
                            <p className={`font-medium max-w-lg mx-auto ${t('text-white/30', 'text-stone-400')}`}>Four simple steps to turn waste into value.</p>
                        </div>
                    </ScrollReveal>

                    <HorizontalScroller>
                        {steps.map((step) => (
                            <div key={step.num} className="min-w-[320px] md:min-w-[360px] flex-shrink-0 select-none">
                                <div className={`group relative rounded-3xl border p-8 h-full transition-all duration-500 overflow-hidden ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10', 'bg-white border-stone-100 hover:shadow-xl hover:-translate-y-1 shadow-sm')}`}>
                                    <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-700" style={{ backgroundColor: step.color }} />
                                    <div className="relative z-10 space-y-5">
                                        <div className="flex items-center justify-between">
                                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: `${step.color}15`, color: step.color }}><step.icon size={26} /></div>
                                            <span className="text-5xl font-black" style={{ color: `${step.color}20` }}>{step.num}</span>
                                        </div>
                                        <h3 className={`text-xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>{step.title}</h3>
                                        <p className={`text-sm font-medium leading-relaxed ${t('text-white/40', 'text-stone-400')}`}>{step.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </HorizontalScroller>

                    <ScrollReveal delay={200}>
                        <div className="flex justify-center pt-12"><CircularFlow /></div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ══════════ 3D PRODUCT CAROUSEL ══════════ */}
            <section className={`relative py-28 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 overflow-hidden transition-colors ${t('bg-[#080808]', 'bg-stone-50')}`}>
                <div className={`absolute top-[20%] left-[-5%] w-[35%] h-[40%] rounded-full blur-[80px] ${t('bg-cyan-900/10', 'bg-cyan-100/30')}`} />
                {isDark && <FloatingParticles particleCount={30} particleSize={1} particleOpacity={0.2} glowIntensity={8} movementSpeed={0.15} mouseInfluence={80} particleColor="#22d3ee" mouseGravity="attract" />}

                <div className="relative z-10 max-w-6xl mx-auto">
                    <ScrollReveal>
                        <div className="text-center space-y-3 mb-16">
                            <p className={`font-semibold text-xs uppercase tracking-[0.2em] ${t('text-cyan-400', 'text-cyan-600')}`}>Products Born From Waste</p>
                            <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Upcycled Marketplace</h2>
                            <p className={`font-medium max-w-lg mx-auto ${t('text-white/30', 'text-stone-400')}`}>Explore what creative recyclers have transformed.</p>
                        </div>
                    </ScrollReveal>
                    <Carousel3D images={productImages} itemWidth={220} itemHeight={140} rotateSpeed={24} translateZ={360} borderRadius={16} />
                </div>
            </section>

            {/* ══════════ ROLLING NUMBER STATS ══════════ */}
            <section className={`py-28 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 relative overflow-hidden transition-colors ${t('bg-[#060606]', 'bg-white')}`}>
                <div className={`absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full blur-[100px] ${t('bg-emerald-900/10', 'bg-emerald-100/30')}`} />
                <div className="relative z-10 max-w-6xl mx-auto">
                    <ScrollReveal>
                        <div className="text-center space-y-2 mb-14">
                            <p className={`font-semibold text-xs uppercase tracking-[0.2em] ${t('text-emerald-400', 'text-emerald-600')}`}>Real-Time Stats</p>
                            <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Our Collective Impact</h2>
                        </div>
                    </ScrollReveal>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        <RollingNumberCard value={impactStats.totalWasteKg} label="Waste Recycled" suffix=" kg" icon={Scale} glowColor="#34d399" delay={0} />
                        <RollingNumberCard value={impactStats.totalEarned} label="Earned by Sellers" prefix="₹" icon={TrendingUp} glowColor="#a78bfa" delay={150} />
                        <RollingNumberCard value={impactStats.totalProductsMade} label="Products Made" icon={Package} glowColor="#22d3ee" delay={300} />
                        <RollingNumberCard value={impactStats.co2Saved} label="CO₂ Saved (kg)" icon={Leaf} glowColor="#2dd4bf" delay={450} />
                    </div>
                </div>
            </section>

            {/* ══════════ ROLE CARDS ══════════ */}
            <section className={`py-28 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 relative overflow-hidden transition-colors ${t('bg-[#0a0a0a]', 'bg-stone-50')}`}>
                <div className={`absolute top-[-10%] left-[30%] w-[40%] h-[40%] rounded-full blur-[100px] ${t('bg-indigo-900/10', 'bg-indigo-100/30')}`} />
                {isDark && <FloatingParticles particleCount={20} particleSize={1} particleOpacity={0.1} glowIntensity={5} movementSpeed={0.1} particleColor="#818cf8" mouseGravity="repel" mouseInfluence={60} />}

                <div className="relative z-10 max-w-6xl mx-auto">
                    <ScrollReveal>
                        <div className="text-center space-y-2 mb-16">
                            <p className={`font-semibold text-xs uppercase tracking-[0.2em] ${t('text-indigo-400', 'text-indigo-600')}`}>Choose Your Path</p>
                            <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Join the Revolution</h2>
                            <p className={`font-medium ${t('text-white/30', 'text-stone-400')}`}>Pick your role. Start making a difference today.</p>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roles.map((role, i) => (
                            <ScrollReveal key={role.id} delay={i * 100}>
                                <div className={`group relative rounded-3xl p-8 border transition-all duration-500 text-center space-y-5 h-full flex flex-col overflow-hidden ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10', 'bg-white border-stone-100 hover:shadow-xl hover:-translate-y-1 shadow-sm')}`}>
                                    <div className={`w-16 h-16 bg-gradient-to-br ${role.gradient} text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}><role.icon size={28} /></div>
                                    <h3 className={`text-xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>{role.label}</h3>
                                    <p className={`text-sm font-medium flex-grow ${t('text-white/30', 'text-stone-400')}`}>{role.desc}</p>
                                    <Link to={role.path}>
                                        <button className={`w-full py-3 px-5 bg-gradient-to-r ${role.gradient} text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2`}><ArrowRight size={16} /> Join as {role.label.split(' ')[0]}</button>
                                    </Link>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════ FOOTER ══════════ */}
            <footer className={`py-16 text-center space-y-4 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 border-t transition-colors ${t('bg-[#050505] text-white/30 border-white/5', 'bg-white text-stone-400 border-stone-100')}`}>
                <div className={`flex items-center justify-center gap-2 text-xl font-black ${t('text-teal-400', 'text-emerald-600')}`}><Recycle size={22} /> LoopIt</div>
                <p className="text-xs font-medium">Built for a greener planet. Every loop counts.</p>
                <p className="text-[10px] opacity-50">© 2026 LoopIt — Circular Economy Platform</p>
            </footer>
        </div>
    );
};

export default Landing;
