import React, { useState, useEffect } from 'react'

export default function ShowHidePassword({ setMetaData, currentMetaData }) {

    const myDetails = {
        qNumber: 3,
        title: "Show/Hide Password",
        description: "Create a password input field with a button.  ~ Requirements: Clicking the button toggles input type between password and text.Use useState to track visibility."
    };

    useEffect(() => {
        if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
            setMetaData(myDetails);
        }
    }, [setMetaData, currentMetaData]);

    const [isVisible, setVisible] = useState(() => {
        const savedisVisible = localStorage.getItem("isVisible");
        return savedisVisible ? JSON.parse(savedisVisible) : false;
    })




    useEffect(() => {
        localStorage.setItem("isVisible", JSON.stringify(isVisible))
    }, [isVisible]);


    const showHide = () => {

        setVisible(isVisible ? false : true);

    }

    return (
        <>
            {/* <input type={isVisible ? "text" : "password"} placeholder="Enter password" />
            <button onClick={showHide}>{isVisible ? "Hide" : "Show"}</button> */}


            <div className="max-w-sm mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Password
                </label>

                {/* 1. Relative Container wraps both elements */}
                <div className="relative flex items-center">
                    <input
                        type={isVisible ? "text" : "password"}
                        placeholder="Enter password"
                        className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />

                    {/* 2. Absolute positioning pins the button inside the input field */}
                    <button
                        onClick={showHide}
                        type="button"
                        className="absolute right-3 p-1.5 text-slate-400 hover:text-slate-600 active:scale-95 transition-all rounded-lg focus:outline-none"
                        aria-label={isVisible ? "Hide password" : "Show password"}
                    >
                        {isVisible ? (
                            /* Eye Slash Icon (Hide) */
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                            </svg>
                        ) : (
                            /* Eye Icon (Show) */
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </>
    )
}
