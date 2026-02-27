import React from 'react';
import { ShoppingBag, Leaf, Package } from 'lucide-react';

const ProductCard = ({ product, onBuy }) => {
    const statusBadge = {
        pending_seller: { label: 'Offered to Seller', color: 'bg-amber-50 text-amber-700 border-amber-100' },
        listed: { label: 'Available', color: 'bg-green-50 text-green-700 border-green-100' },
        sold: { label: 'Sold', color: 'bg-stone-100 text-stone-500 border-stone-200' },
        donated: { label: 'Donated', color: 'bg-teal-50 text-teal-700 border-teal-100' },
    };

    const badge = statusBadge[product.status] || statusBadge.listed;

    return (
        <div className="group bg-white rounded-3xl border border-stone-100 shadow-sm hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500 overflow-hidden flex flex-col">
            {/* Image */}
            <div className="relative h-52 bg-gradient-to-br from-green-50 to-emerald-50 overflow-hidden">
                {product.photoURL ? (
                    <img src={product.photoURL} alt={product.productName} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Package size={48} className="text-green-200" />
                    </div>
                )}
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${badge.color}`}>
                    {badge.label}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4 flex-grow flex flex-col">
                <div>
                    <h3 className="text-lg font-extrabold text-stone-900 tracking-tight">{product.productName}</h3>
                    <p className="text-stone-400 text-xs font-medium mt-1 line-clamp-2">{product.description}</p>
                </div>

                <div className="flex items-center justify-between">
                    <div className="text-2xl font-black text-green-800">₹{product.price}</div>
                    <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg">
                        <Leaf size={12} className="text-green-600" />
                        <span className="text-[10px] font-bold text-green-700">Saved {product.ecoImpact}kg</span>
                    </div>
                </div>

                {product.status === 'listed' && onBuy && (
                    <button
                        onClick={() => onBuy(product)}
                        className="w-full py-3 bg-green-800 text-white rounded-xl font-bold text-sm hover:bg-green-950 transition-all shadow-lg shadow-green-900/10 active:scale-95 flex items-center justify-center gap-2 mt-auto"
                    >
                        <ShoppingBag size={16} /> Buy Now
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
