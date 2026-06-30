import React, { useState, useEffect } from 'react';

export default function ShoppingCartQuantity({ setMetaData, currentMetaData }) {

    
    const myDetails = {
        qNumber: 6,
        title: "Shopping Cart & Quantity Manager",
        description: "Product management matrix featuring quantity guards (min 1), real-time price calculators, and LocalStorage state preservation."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }

  
    const availableProducts = [
        { id: 101, name: "Premium Wireless Headphones", price: 149, image: "🎧" },
        { id: 102, name: "Mechanical Gaming Keyboard", price: 89, image: "⌨️" },
        { id: 103, name: "Ergonomic Wireless Mouse", price: 49, image: "🖱️" }
    ];

   
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("shopping_cart_items");
        return savedCart ? JSON.parse(savedCart) : [];
    });

   
    useEffect(() => {
        localStorage.setItem("shopping_cart_items", JSON.stringify(cartItems));
    }, [cartItems]);

   
    const handleAddToCart = (product) => {
        setCartItems((prevItems) => {
            const exists = prevItems.find((item) => item.id === product.id);
            if (exists) {
                
                return prevItems;
            }
         
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };

    const handleIncrement = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const handleDecrement = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const handleRemoveFromCart = (id) => {
        const filteredCart = cartItems.filter((item) => item.id !== id);
        setCartItems(filteredCart);
    };

    
    const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-2xl p-6 shadow-inner">
            
           
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6">
                <h2 className="text-md font-bold text-slate-800">Store Marketplace</h2>
                <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl font-bold text-sm">
                    <span>🛒 Cart Status:</span>
                    <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-md text-xs font-black tabular-nums">
                        {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
                    </span>
                </div>
            </div>

           
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
               
                <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Available Products</h3>
                    <div className="space-y-3">
                        {availableProducts.map((product) => {
                            const isInCart = cartItems.some((item) => item.id === product.id);
                            return (
                                <div key={product.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow transition-all duration-200">
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl bg-slate-50 p-2 rounded-xl">{product.image}</span>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-700">{product.name}</h4>
                                            <p className="text-sm font-black text-indigo-600">${product.price}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        disabled={isInCart}
                                        className={`px-3 py-2 text-xs font-bold rounded-xl transition-all ${
                                            isInCart 
                                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 cursor-not-allowed'
                                                : 'bg-slate-900 text-white hover:bg-slate-800 active:scale-95'
                                        }`}
                                    >
                                        {isInCart ? '✓ Added' : '＋ Add to Cart'}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                
                <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm flex flex-col justify-between min-h-[320px]">
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Your Shopping Cart</h3>
                        
                        {cartItems.length === 0 ? (
                            <div className="text-center py-12 text-slate-400 text-sm italic">
                                Your cart is empty. Add items from the catalog.
                            </div>
                        ) : (
                            <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
                                {cartItems.map((item) => (
                                    <li key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                        <div className="flex-1 min-w-0 pr-2">
                                            <h5 className="text-xs font-bold text-slate-700 truncate">{item.name}</h5>
                                            <p className="text-xs font-medium text-slate-400 mt-0.5">
                                                ${item.price} × {item.quantity} = <span className="font-bold text-slate-600">${item.price * item.quantity}</span>
                                            </p>
                                        </div>

                                        
                                        <div className="flex items-center gap-3 shrink-0">
                                            <div className="flex items-center border border-slate-200 bg-white rounded-lg overflow-hidden shadow-sm">
                                                <button 
                                                    onClick={() => handleDecrement(item.id)}
                                                    disabled={item.quantity <= 1}
                                                    className="px-2.5 py-1 text-slate-500 hover:bg-slate-50 font-black disabled:opacity-30 transition-all text-sm"
                                                >
                                                    -
                                                </button>
                                                <span className="px-2 font-bold text-xs text-slate-700 min-w-[20px] text-center tabular-nums">
                                                    {item.quantity}
                                                </span>
                                                <button 
                                                    onClick={() => handleIncrement(item.id)}
                                                    className="px-2.5 py-1 text-slate-500 hover:bg-slate-50 font-black transition-all text-sm"
                                                >
                                                    +
                                                </button>
                                            </div>

                                           
                                            <button 
                                                onClick={() => handleRemoveFromCart(item.id)}
                                                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-all"
                                                title="Remove item"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                                </svg>
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    
                    {cartItems.length > 0 && (
                        <div className="border-t border-slate-100 pt-4 mt-4 flex justify-between items-center">
                            <span className="text-sm font-bold text-slate-500">Cart Total Value:</span>
                            <span className="text-xl font-black text-slate-800 tabular-nums">${cartTotalPrice}</span>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}