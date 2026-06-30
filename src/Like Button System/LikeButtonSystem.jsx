import React, { useState, useEffect } from 'react';

export default function LikeButtonSystem({ setMetaData, currentMetaData }) {

  
    const myDetails = {
        qNumber: 9,
        title: "Like Button Interaction Engine",
        description: "A social post component containing dynamic state toggles, micro-animations, and conditional statistical layout increments."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }

    
    const [isLiked, setIsLiked] = useState(() => {
        const savedLikeStatus = localStorage.getItem("post_is_liked");
        return savedLikeStatus ? JSON.parse(savedLikeStatus) : false;
    });

    
    useEffect(() => {
        localStorage.setItem("post_is_liked", JSON.stringify(isLiked));
    }, [isLiked]);
    
    
    const baseLikeCount = 42; 
    const currentLikes = isLiked ? baseLikeCount + 1 : baseLikeCount;

    const toggleLike = () => {
        setIsLiked((prev) => !prev);
    };

    return (
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            
           
            <div className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-black text-sm shadow-md shadow-indigo-100">
                    U
                </div>
                <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-none">Frontend Dev Intern</h4>
                    <span className="text-[11px] font-medium text-slate-400">Just now • Public</span>
                </div>
            </div>

           
            <div className="px-4 pb-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                    Building reactive UI states with Tailwind CSS makes styling interactions like this custom heart toggle a breeze! Go ahead and test the button down below. 🚀 #ReactJS #TailwindCSS #Coding
                </p>
            </div>

            
            <div className="px-4 py-2 border-t border-b border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-400">
                <div className="flex items-center gap-1.5">
                    <span className="flex items-center justify-center w-5 h-5 bg-rose-500 rounded-full text-[10px] text-white">
                        ❤️
                    </span>
                    <span className="text-slate-600 font-bold tabular-nums">
                        {currentLikes} {currentLikes === 1 ? 'like' : 'likes'}
                    </span>
                </div>
                <div>0 comments</div>
            </div>

            
            <div className="p-2 bg-slate-50/50 flex gap-1">
                <button
                    onClick={toggleLike}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm tracking-wide select-none transition-all duration-200 active:scale-95 ${
                        isLiked
                            ? 'bg-rose-50 text-rose-600 shadow-sm shadow-rose-100/50'
                            : 'text-slate-600 hover:bg-slate-100'
                    }`}
                >
                   
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        strokeWidth={2} 
                        stroke="currentColor" 
                        className={`w-5 h-5 transition-transform duration-200 ${
                            isLiked ? 'fill-rose-600 stroke-rose-600 scale-110' : 'fill-none text-slate-400'
                        }`}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                    </svg>
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                </button>
            </div>

        </div>
    );
}