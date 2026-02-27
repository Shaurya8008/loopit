import React, { useState, useRef } from 'react';
import { Camera, Upload, Scan, Loader2, CheckCircle2, XCircle, Sparkles, Zap, Recycle, CircleDollarSign, AlertTriangle, ArrowRight, Undo2, ShoppingBag, Hammer, Lightbulb } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import wasteSuggestions from '../data/wasteSuggestions';
import { useT } from '../utils/theme';

const WASTE_API_URL = import.meta.env.VITE_WASTEVISION_API_URL || 'http://localhost:5003';

// Demo fallback data
const DEMO_RESULTS = {
    plastic: { waste_type: 'plastic', confidence: 92, composition: { 'PET Plastic': 65, 'HDPE': 25, 'Other Polymers': 10 }, recyclability_score: 78, condition: 'Average', estimated_value_per_kg: '₹8-₹15', is_recyclable: true, suggested_action: 'Separate by plastic type. PET bottles can be recycled into polyester fabric. Remove caps and labels.', top3: { plastic: '92%', cardboard: '5%', trash: '3%' } },
    metal: { waste_type: 'metal', confidence: 88, composition: { 'Aluminum': 45, 'Steel': 40, 'Copper': 15 }, recyclability_score: 95, condition: 'Good', estimated_value_per_kg: '₹25-₹60', is_recyclable: true, suggested_action: 'Metals are highly valuable! Separate ferrous and non-ferrous metals. Aluminum cans can be recycled infinitely.', top3: { metal: '88%', ewaste: '8%', trash: '4%' } },
    paper: { waste_type: 'paper', confidence: 85, composition: { 'Office Paper': 50, 'Cardboard': 30, 'Newspaper': 20 }, recyclability_score: 82, condition: 'Good', estimated_value_per_kg: '₹5-₹12', is_recyclable: true, suggested_action: 'Keep paper dry and clean. Remove staples and plastic windows. Bundle newspapers separately.', top3: { paper: '85%', cardboard: '10%', organic: '5%' } },
    glass: { waste_type: 'glass', confidence: 90, composition: { 'Soda-lime Glass': 80, 'Colored Glass': 20 }, recyclability_score: 100, condition: 'Average', estimated_value_per_kg: '₹2-₹5', is_recyclable: true, suggested_action: 'Glass is 100% recyclable infinitely! Separate by color. Remove metal caps.', top3: { glass: '90%', plastic: '6%', trash: '4%' } },
    ewaste: { waste_type: 'ewaste', confidence: 87, composition: { 'Circuit Board': 40, 'Plastic Casing': 35, 'Copper Wiring': 15, 'Battery': 10 }, recyclability_score: 65, condition: 'Poor', estimated_value_per_kg: '₹30-₹100', is_recyclable: true, suggested_action: 'E-waste contains hazardous materials. Take to authorized e-waste collection center.', top3: { ewaste: '87%', metal: '8%', plastic: '5%' } },
    organic: { waste_type: 'organic', confidence: 83, composition: { 'Food Waste': 60, 'Plant Material': 30, 'Paper/Cardboard': 10 }, recyclability_score: 70, condition: 'Poor', estimated_value_per_kg: '₹1-₹3', is_recyclable: true, suggested_action: 'Start composting! Organic waste makes excellent fertilizer.', top3: { organic: '83%', paper: '10%', trash: '7%' } },
    default: { waste_type: 'plastic', confidence: 79, composition: { 'Mixed Plastic': 55, 'Paper/Cardboard': 25, 'Other': 20 }, recyclability_score: 60, condition: 'Average', estimated_value_per_kg: '₹5-₹12', is_recyclable: true, suggested_action: 'Sort this mixed waste into separate categories for better recycling.', top3: { plastic: '79%', paper: '12%', trash: '9%' } },
};

const WASTE_TYPE_TO_CATEGORY = { plastic: 'Plastic', metal: 'Metal', paper: 'Books', glass: 'Glass', cardboard: 'Books', organic: 'Other', ewaste: 'Electronics', trash: 'Other' };

const guessTypeFromFile = (filename) => {
    const name = (filename || '').toLowerCase();
    if (name.match(/plastic|bottle|pet|hdpe|container/)) return 'plastic';
    if (name.match(/metal|iron|steel|aluminum|copper|can/)) return 'metal';
    if (name.match(/paper|book|newspaper|cardboard|carton/)) return 'paper';
    if (name.match(/glass|jar/)) return 'glass';
    if (name.match(/phone|laptop|circuit|electronic|cable|charger|battery/)) return 'ewaste';
    if (name.match(/food|organic|vegetable|fruit|leaf|plant/)) return 'organic';
    const types = ['plastic', 'metal', 'paper', 'glass', 'ewaste', 'organic'];
    return types[Math.floor(Math.random() * types.length)];
};

const WasteScanner = ({ onAnalysisComplete }) => {
    const { isDark, t } = useT();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [preview, setPreview] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [isDemo, setIsDemo] = useState(false);
    const [showDIY, setShowDIY] = useState(false);
    const [userChoice, setUserChoice] = useState(null); // 'keep' | 'sell'

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError(null); setResult(null); setIsDemo(false); setShowDIY(false); setUserChoice(null);
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
        analyzeImage(file);
    };

    const analyzeImage = async (file) => {
        setAnalyzing(true); setError(null);
        try {
            const formData = new FormData();
            formData.append('image', file);
            const res = await fetch(`${WASTE_API_URL}/analyze`, { method: 'POST', body: formData });
            const data = await res.json();
            if (data.success) {
                setResult(data.analysis); setIsDemo(false);
                if (onAnalysisComplete) onAnalysisComplete(data.analysis);
            } else {
                setError(data.error || 'Server returned an error');
                useDemoFallback(file);
            }
        } catch (err) {
            setError(err.message || 'Connection failed to AI server on port 5003');
            useDemoFallback(file);
        }
        finally { setAnalyzing(false); }
    };

    const useDemoFallback = (file) => {
        const type = guessTypeFromFile(file?.name);
        const demoResult = { ...DEMO_RESULTS[type] };
        demoResult.confidence = Math.min(99, demoResult.confidence + Math.floor(Math.random() * 8 - 2));
        setResult(demoResult); setIsDemo(true); setError(null);
        if (onAnalysisComplete) onAnalysisComplete(demoResult);
    };

    // Get DIY suggestions for the detected waste type
    const category = result ? (WASTE_TYPE_TO_CATEGORY[result.waste_type] || 'Other') : null;
    const diyData = category ? wasteSuggestions[category] : null;

    const WASTE_COLORS = { plastic: '#22d3ee', metal: '#94a3b8', paper: '#a78bfa', glass: '#2dd4bf', cardboard: '#fb923c', organic: '#34d399', ewaste: '#f472b6', trash: '#a1a1aa' };

    return (
        <div className={`rounded-3xl border overflow-hidden transition-all ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
            {/* Header */}
            <div className={`p-5 border-b flex items-center gap-3 ${t('border-white/[0.06] bg-gradient-to-r from-purple-900/20 to-pink-900/20', 'border-stone-100 bg-gradient-to-r from-purple-50 to-pink-50')}`}>
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white shadow-lg"><Scan size={18} /></div>
                <div>
                    <h3 className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>WasteVision AI Scanner</h3>
                    <p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>Powered by Groq LLaMA 4 Scout</p>
                </div>
                <div className={`ml-auto text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg ${t('bg-emerald-500/10 text-emerald-400', 'bg-emerald-50 text-emerald-600')}`}>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse" />Live
                </div>
            </div>

            <div className="p-5">
                {/* Upload Area */}
                {!preview && !analyzing && !result && (
                    <button onClick={() => fileInputRef.current?.click()}
                        className={`w-full py-12 border-2 border-dashed rounded-2xl flex flex-col items-center gap-3 transition-all hover:scale-[1.01] ${t('border-white/10 hover:border-purple-500/30 hover:bg-white/[0.02]', 'border-stone-200 hover:border-purple-300 hover:bg-purple-50/30')}`}>
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${t('bg-white/5', 'bg-stone-100')}`}>
                            <Camera size={28} className={t('text-white/30', 'text-stone-400')} />
                        </div>
                        <div className="text-center">
                            <p className={`text-sm font-bold ${t('text-white/60', 'text-stone-600')}`}>Upload waste photo</p>
                            <p className={`text-[10px] font-medium mt-1 ${t('text-white/20', 'text-stone-400')}`}>AI will identify type, recyclability, value & DIY ideas</p>
                        </div>
                    </button>
                )}

                <input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileSelect} />

                {/* Preview + Loading */}
                {preview && (
                    <div className="space-y-4">
                        <div className="relative rounded-2xl overflow-hidden">
                            <img src={preview} alt="Waste" className="w-full h-48 object-cover" />
                            {analyzing && (
                                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center flex-col gap-3">
                                    <Loader2 size={32} className="text-purple-400 animate-spin" />
                                    <p className="text-white text-sm font-bold">Analyzing waste...</p>
                                    <p className="text-white/40 text-xs">AI is identifying materials</p>
                                </div>
                            )}
                        </div>
                        {!analyzing && !result && (
                            <button onClick={() => { setPreview(null); fileInputRef.current?.click(); }}
                                className={`w-full py-2 text-xs font-bold rounded-xl transition-colors ${t('text-white/30 hover:text-white/50 hover:bg-white/5', 'text-stone-400 hover:text-stone-600 hover:bg-stone-50')}`}>
                                Choose Different Photo
                            </button>
                        )}
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className={`mt-4 p-4 rounded-2xl border flex items-start gap-3 ${t('bg-red-500/5 border-red-500/15', 'bg-red-50 border-red-200')}`}>
                        <XCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className={`text-sm font-bold ${t('text-red-400', 'text-red-600')}`}>Analysis Failed</p>
                            <p className={`text-xs mt-1 ${t('text-white/30', 'text-stone-500')}`}>{error}</p>
                        </div>
                    </div>
                )}

                {/* ===== RESULTS ===== */}
                {result && (
                    <div className="mt-4 space-y-4 animate-fade-in">
                        {isDemo && (
                            <div className={`p-3 rounded-xl border flex items-center gap-2 ${t('bg-amber-500/5 border-amber-500/15', 'bg-amber-50 border-amber-200')}`}>
                                <AlertTriangle size={14} className="text-amber-500" />
                                <p className={`text-[10px] font-bold ${t('text-amber-400', 'text-amber-600')}`}>Demo Mode — showing intelligent mock analysis</p>
                            </div>
                        )}

                        {/* Main Result */}
                        <div className={`p-5 rounded-2xl border ${t('bg-white/[0.04] border-white/[0.08]', 'bg-stone-50 border-stone-200')}`}>
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-emerald-400" />
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Identified</span>
                                </div>
                                <span className="text-xs font-black text-emerald-400">{result.confidence}% confident</span>
                            </div>
                            <h4 className="text-xl font-black capitalize" style={{ color: WASTE_COLORS[result.waste_type] || '#a1a1aa' }}>{result.waste_type}</h4>
                            <p className={`text-xs font-medium mt-1 ${t('text-white/40', 'text-stone-500')}`}>Condition: {result.condition}</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className={`p-4 rounded-2xl border text-center ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <Recycle size={18} className="text-emerald-400 mx-auto mb-2" />
                                <p className={`text-lg font-black ${result.recyclability_score >= 60 ? 'text-emerald-400' : result.recyclability_score >= 30 ? 'text-amber-400' : 'text-red-400'}`}>{result.recyclability_score}%</p>
                                <p className={`text-[9px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Recyclable</p>
                            </div>
                            <div className={`p-4 rounded-2xl border text-center ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <CircleDollarSign size={18} className="text-amber-400 mx-auto mb-2" />
                                <p className={`text-lg font-black ${t('text-amber-400', 'text-amber-600')}`}>{result.estimated_value_per_kg}</p>
                                <p className={`text-[9px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Per KG Value</p>
                            </div>
                        </div>

                        {/* Composition */}
                        {result.composition && (
                            <div className={`p-4 rounded-2xl border space-y-3 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Composition</p>
                                {Object.entries(result.composition).map(([mat, pct]) => (
                                    <div key={mat} className="space-y-1">
                                        <div className="flex items-center justify-between">
                                            <span className={`text-xs font-bold capitalize ${t('text-white/60', 'text-stone-600')}`}>{mat}</span>
                                            <span className={`text-xs font-bold ${t('text-white/40', 'text-stone-500')}`}>{pct}%</span>
                                        </div>
                                        <div className={`w-full h-1.5 rounded-full ${t('bg-white/5', 'bg-stone-100')}`}>
                                            <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all" style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* AI Suggestion */}
                        <div className={`p-4 rounded-2xl border flex items-start gap-3 ${t('bg-teal-500/5 border-teal-500/10', 'bg-teal-50 border-teal-200')}`}>
                            <Zap size={16} className="text-teal-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-teal-400/60', 'text-teal-600')}`}>AI Suggestion</p>
                                <p className={`text-sm font-medium mt-1 ${t('text-white/60', 'text-stone-600')}`}>{result.suggested_action}</p>
                            </div>
                        </div>

                        {/* ===== DIY DECOR IDEAS ===== */}
                        {diyData && (
                            <div className={`rounded-2xl border overflow-hidden ${t('bg-gradient-to-b from-amber-900/10 to-transparent border-amber-500/10', 'bg-gradient-to-b from-amber-50 to-white border-amber-200')}`}>
                                <button onClick={() => setShowDIY(!showDIY)}
                                    className={`w-full p-4 flex items-center gap-3 transition-colors ${t('hover:bg-white/[0.02]', 'hover:bg-amber-50/50')}`}>
                                    <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center text-white shadow-md"><Hammer size={16} /></div>
                                    <div className="text-left flex-grow">
                                        <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>🎨 What can you make from this?</p>
                                        <p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{diyData.diyIdeas.length} DIY home decor & upcycling ideas</p>
                                    </div>
                                    <Lightbulb size={18} className={`transition-transform ${showDIY ? 'rotate-180 text-amber-400' : t('text-white/20', 'text-stone-400')}`} />
                                </button>

                                {showDIY && (
                                    <div className="px-4 pb-4 space-y-3 animate-fade-in">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {diyData.diyIdeas.map((idea, i) => (
                                                <div key={i} className={`rounded-2xl border p-4 space-y-2 transition-all hover:scale-[1.01] ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]', 'bg-white border-stone-200 hover:shadow-md')}`}>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xl">{idea.icon}</span>
                                                        <h4 className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{idea.name}</h4>
                                                    </div>
                                                    <p className={`text-[11px] font-medium leading-relaxed ${t('text-white/30', 'text-stone-400')}`}>{idea.desc}</p>
                                                    <span className={`inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${idea.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400' :
                                                        idea.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                                            'bg-red-500/10 text-red-400'}`}>{idea.difficulty}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ===== KEEP OR SELL DECISION ===== */}
                        {!userChoice && (
                            <div className={`p-5 rounded-2xl border space-y-4 ${t('bg-gradient-to-b from-emerald-900/10 to-transparent border-emerald-500/10', 'bg-gradient-to-b from-emerald-50 to-white border-emerald-200')}`}>
                                <div className="text-center">
                                    <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>What would you like to do?</p>
                                    <p className={`text-[10px] font-medium mt-1 ${t('text-white/30', 'text-stone-400')}`}>You can make DIY items yourself or sell the waste on LoopIt</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <button onClick={() => { setUserChoice('keep'); }}
                                        className={`p-4 rounded-2xl border text-center space-y-2 transition-all hover:scale-[1.02] ${t('bg-white/[0.03] border-white/[0.08] hover:bg-purple-500/10 hover:border-purple-500/20', 'bg-white border-stone-200 hover:bg-purple-50 hover:border-purple-300 shadow-sm')}`}>
                                        <Undo2 size={24} className="text-purple-400 mx-auto" />
                                        <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>I'll Keep It</p>
                                        <p className={`text-[10px] font-medium ${t('text-white/20', 'text-stone-400')}`}>Make DIY decor items at home</p>
                                    </button>
                                    <button onClick={() => { setUserChoice('sell'); }}
                                        className={`p-4 rounded-2xl border text-center space-y-2 transition-all hover:scale-[1.02] ${t('bg-white/[0.03] border-white/[0.08] hover:bg-emerald-500/10 hover:border-emerald-500/20', 'bg-white border-stone-200 hover:bg-emerald-50 hover:border-emerald-300 shadow-sm')}`}>
                                        <ShoppingBag size={24} className="text-emerald-400 mx-auto" />
                                        <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>Sell on LoopIt</p>
                                        <p className={`text-[10px] font-medium ${t('text-white/20', 'text-stone-400')}`}>Earn {result.estimated_value_per_kg}/kg</p>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ===== CHOICE CONFIRMATION ===== */}
                        {userChoice === 'keep' && (
                            <div className={`p-5 rounded-2xl border space-y-3 animate-fade-in ${t('bg-purple-500/5 border-purple-500/15', 'bg-purple-50 border-purple-200')}`}>
                                <div className="flex items-center gap-2">
                                    <Sparkles size={16} className="text-purple-400" />
                                    <p className={`text-sm font-black ${t('text-purple-300', 'text-purple-700')}`}>Great choice! 🎨</p>
                                </div>
                                <p className={`text-xs font-medium ${t('text-white/40', 'text-stone-500')}`}>
                                    Try making one of the DIY ideas above! Check the difficulty ratings and pick something fun. You'll save waste from the landfill AND get a cool handmade item.
                                </p>
                                <p className={`text-[10px] font-bold ${t('text-purple-400/60', 'text-purple-600')}`}>💡 Tip: Take photos of your creation and share on the marketplace!</p>
                                <button onClick={() => { setUserChoice(null); setShowDIY(true); }}
                                    className={`text-xs font-bold ${t('text-purple-400 hover:text-purple-300', 'text-purple-600 hover:text-purple-700')} transition-colors`}>
                                    Changed your mind? Sell it instead →
                                </button>
                            </div>
                        )}

                        {userChoice === 'sell' && (
                            <div className={`p-5 rounded-2xl border space-y-3 animate-fade-in ${t('bg-emerald-500/5 border-emerald-500/15', 'bg-emerald-50 border-emerald-200')}`}>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-emerald-400" />
                                    <p className={`text-sm font-black ${t('text-emerald-300', 'text-emerald-700')}`}>Let's list it! 💰</p>
                                </div>
                                <p className={`text-xs font-medium ${t('text-white/40', 'text-stone-500')}`}>
                                    Your <span className="font-bold capitalize">{result.waste_type}</span> waste can earn you <span className="font-bold text-emerald-400">{result.estimated_value_per_kg}/kg</span>.
                                    Fill in the details below and a recycler will pick it up!
                                </p>
                                <p className={`text-[10px] font-bold ${t('text-emerald-400/60', 'text-emerald-600')}`}>✅ Form has been auto-filled from your scan. Just add quantity & location!</p>
                                <button onClick={() => { setUserChoice(null); setShowDIY(true); }}
                                    className={`text-xs font-bold ${t('text-emerald-400 hover:text-emerald-300', 'text-emerald-600 hover:text-emerald-700')} transition-colors`}>
                                    Changed your mind? Keep it instead →
                                </button>
                            </div>
                        )}

                        {/* Scan Again */}
                        <button onClick={() => { setPreview(null); setResult(null); setIsDemo(false); setShowDIY(false); setUserChoice(null); fileInputRef.current?.click(); }}
                            className={`w-full py-3 border rounded-xl text-sm font-bold transition-all ${t('border-white/10 text-white/40 hover:bg-white/5', 'border-stone-200 text-stone-500 hover:bg-stone-50')}`}>
                            Scan Another Item
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WasteScanner;
