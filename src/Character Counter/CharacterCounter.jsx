import React, { useState, useEffect } from 'react'

export default function CharacterCounter({ setMetaData, currentMetaData }) {

    const myDetails = {
        qNumber: 4,
        title: "Character Counter",
        description: "Create a textarea. ~ Requirements: Display the number of characters typed. Show a warning when characters exceed 100."
    };

    
    useEffect(() => {
        if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
            setMetaData(myDetails);
        }
    }, [setMetaData, currentMetaData]);

    
    const [text, setText] = useState(() => {
        const savedText = localStorage.getItem("typedText");
        return savedText ? JSON.parse(savedText) : "";
    });

    
    useEffect(() => {
        localStorage.setItem("typedText", JSON.stringify(text));
    }, [text]);

    const handeChange = (e) => {
        setText(e.target.value);
    }

   
    const initCount = text.length;
    const isWarningVisible = initCount > 100;

    return (
        <>
            {/* <textarea onChange={handeChange}></textarea>
            <h1>{initCount}</h1>
            {isWarningVisible && (
                <p style={{ color: 'red' }}>Warning: Character limit exceeded (100+)</p>
            )} */}

            <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">

              
                <div className="flex justify-between items-center mb-3">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Your Message
                    </label>

                    <span className={`text-xs font-black px-2.5 py-1 rounded-full tracking-wide transition-colors duration-200 ${isWarningVisible
                            ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                            : initCount >= 85
                                ? 'bg-amber-50 text-amber-600 ring-1 ring-amber-200'
                                : 'bg-slate-50 text-slate-600'
                        }`}>
                        {initCount} / 100
                    </span>
                </div>

                
                <div className="relative">
                    <textarea
                        value={text}            // Keeps state bound to the element on refresh
                        maxLength={101}         // Hard-stops entry so user cannot type past 101 characters
                        onChange={handeChange}
                        placeholder="Type something insightful here..."
                        rows={4}
                        className={`w-full p-4 bg-slate-50 border rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 resize-none ${isWarningVisible
                                ? 'border-rose-300 focus:ring-rose-500 bg-rose-50/20'
                                : 'border-slate-200 focus:ring-indigo-500'
                            }`}
                    />
                </div>

                
                <div className="h-5 mt-2 overflow-hidden">
                    {isWarningVisible && (
                        <p className="text-xs font-medium text-rose-600 flex items-center gap-1.5 animate-slide-up">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
                            </svg>
                            Warning: Character limit exceeded (100+)
                        </p>
                    )}
                </div>

            </div>
        </>
    )
}