import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Recycle, Menu, X, Bell, Home, ShoppingBag, PlusCircle, Truck, BarChart3, Sun, Moon, User, LogIn, LogOut, MapPin } from 'lucide-react';
import DockNav from './DockNav';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useT } from '../utils/theme';

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const { notifications, setNotifications } = useData();
    const { user, isSignedIn, signOut, role } = useAuth();
    const { isDark, toggleTheme, t } = useT();
    const location = useLocation();
    const navigate = useNavigate();

    const unreadCount = notifications.filter(n => !n.isRead).length;
    const markAllAsRead = () => setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    const toggleNotifications = () => { const o = !notifOpen; setNotifOpen(o); setProfileMenuOpen(false); if (o && unreadCount > 0) markAllAsRead(); };

    const navLinks = [
        { to: '/', label: 'Home', icon: Home },
        { to: '/track', label: 'Track', icon: MapPin },
        { to: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
        { to: '/seller/list', label: 'Sell Waste', icon: PlusCircle },
        { to: '/recycler/feed', label: 'Waste Feed', icon: Truck },
        { to: '/impact', label: 'Impact', icon: BarChart3 },
    ];

    const isActive = (path) => location.pathname === path;
    const dockItems = navLinks.map(link => ({ label: link.label, icon: link.icon, activeColor: isActive(link.to) ? '#0d9488' : '#16a34a', onClick: () => navigate(link.to) }));

    const handleLogout = () => {
        signOut();
        setProfileMenuOpen(false);
        setMobileOpen(false);
        navigate('/');
    };

    return (
        <nav className={`sticky top-0 z-50 backdrop-blur-2xl border-b transition-colors duration-300 ${t('bg-stone-950/70 border-white/5', 'bg-white/80 border-stone-200/60')}`}>
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white group-hover:rotate-180 transition-transform duration-700 shadow-lg shadow-emerald-600/20"><Recycle size={18} /></div>
                        <span className={`text-lg font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Loop<span className="text-teal-500">It</span></span>
                    </Link>

                    <div className="hidden md:flex items-center justify-center"><DockNav items={dockItems} /></div>

                    <div className="flex items-center gap-2">
                        <button onClick={toggleTheme} className={`p-2.5 rounded-xl transition-all duration-300 ${t('hover:bg-white/10 text-white/50 hover:text-amber-400', 'hover:bg-stone-100 text-stone-400 hover:text-indigo-500')}`} title={isDark ? 'Light Mode' : 'Dark Mode'}>
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        {isSignedIn && (
                            <div className="relative">
                                <button onClick={toggleNotifications} className={`relative p-2.5 rounded-xl transition-colors ${t('hover:bg-white/10 text-white/50 hover:text-white', 'hover:bg-stone-100 text-stone-400 hover:text-stone-900')}`}>
                                    <Bell size={18} />
                                    {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">{unreadCount}</span>}
                                </button>
                                {notifOpen && (
                                    <div className={`absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl border overflow-hidden z-50 ${t('bg-stone-900 shadow-black/30 border-white/10', 'bg-white shadow-stone-900/10 border-stone-100')}`}>
                                        <div className={`p-4 border-b flex items-center justify-between ${t('border-white/5', 'border-stone-100')}`}>
                                            <h3 className={`font-bold text-sm ${t('text-white', 'text-stone-900')}`}>Notifications</h3>
                                            <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>{unreadCount} new</span>
                                        </div>
                                        <div className="max-h-64 overflow-y-auto">
                                            {notifications.length === 0 ? <div className={`p-6 text-center text-sm ${t('text-white/40', 'text-stone-400')}`}>You're all caught up! 🎉</div> :
                                                notifications.map(n => (
                                                    <div key={n.id} className={`px-4 py-3 border-b transition-colors ${t(`border-white/5 hover:bg-white/5 ${!n.isRead ? 'bg-teal-950/30' : ''}`, `border-stone-50 hover:bg-stone-50 ${!n.isRead ? 'bg-emerald-50/50' : ''}`)}`}>
                                                        <p className={`text-sm font-medium ${t('text-white/80', 'text-stone-700')}`}>{n.message}</p>
                                                        <p className={`text-[10px] mt-1 font-semibold uppercase tracking-wider ${t('text-white/30', 'text-stone-400')}`}>{n.createdAt.toLocaleDateString()}</p>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {isSignedIn ? (
                            <div className="relative">
                                <button onClick={() => { setProfileMenuOpen(!profileMenuOpen); setNotifOpen(false); }}
                                    className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-colors ${t('bg-white/5 border-white/10 hover:bg-white/10', 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100')}`}>
                                    <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center text-white text-[10px] font-black">{user?.name?.charAt(0) || 'U'}</div>
                                    <span className={`text-xs font-bold ${t('text-white/70', 'text-stone-700')}`}>{user?.name?.split(' ')[0]}</span>
                                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${t('text-teal-400 bg-teal-500/10', 'text-emerald-700 bg-emerald-100')}`}>{role}</span>
                                </button>

                                {profileMenuOpen && (
                                    <div className={`absolute right-0 mt-2 w-52 rounded-2xl shadow-2xl border overflow-hidden z-50 ${t('bg-stone-900 border-white/10', 'bg-white border-stone-100 shadow-lg')}`}>
                                        <Link to="/profile" onClick={() => setProfileMenuOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors ${t('text-white/60 hover:bg-white/5 hover:text-white', 'text-stone-600 hover:bg-stone-50 hover:text-stone-900')}`}>
                                            <User size={16} /> My Profile
                                        </Link>
                                        <button onClick={handleLogout}
                                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold transition-colors border-t ${t('text-red-400 hover:bg-red-500/10 border-white/5', 'text-red-500 hover:bg-red-50 border-stone-100')}`}>
                                            <LogOut size={16} /> Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all">
                                <LogIn size={14} /> Sign In
                            </Link>
                        )}

                        <button onClick={() => setMobileOpen(!mobileOpen)} className={`md:hidden p-2 rounded-xl transition-colors ${t('hover:bg-white/10 text-white/60', 'hover:bg-stone-100 text-stone-600')}`}>
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {mobileOpen && (
                    <div className={`md:hidden pb-4 border-t mt-2 pt-3 space-y-1 animate-fade-in ${t('border-white/5', 'border-stone-100')}`}>
                        {navLinks.map(link => (
                            <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive(link.to) ? t('bg-teal-500/10 text-teal-400', 'bg-emerald-50 text-emerald-800') : t('text-white/40 hover:bg-white/5', 'text-stone-500 hover:bg-stone-50')}`}>
                                <link.icon size={18} /> {link.label}
                            </Link>
                        ))}
                        {isSignedIn ? (
                            <>
                                <Link to="/profile" onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${t('text-white/40 hover:bg-white/5', 'text-stone-500 hover:bg-stone-50')}`}><User size={18} /> Profile</Link>
                                <div className={`flex items-center gap-2 px-4 py-3 mt-2 rounded-xl border ${t('bg-white/5 border-white/10', 'bg-emerald-50 border-emerald-100')}`}>
                                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center text-white text-xs font-black">{user?.name?.charAt(0)}</div>
                                    <div className="flex-grow"><p className={`text-sm font-bold ${t('text-white/90', 'text-stone-900')}`}>{user?.name}</p><p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-teal-400', 'text-emerald-600')}`}>{role}</p></div>
                                </div>
                                <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-xl text-sm font-bold ${t('text-red-400 hover:bg-red-500/10', 'text-red-500 hover:bg-red-50')}`}><LogOut size={18} /> Sign Out</button>
                            </>
                        ) : (
                            <Link to="/login" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl"><LogIn size={18} /> Sign In</Link>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
