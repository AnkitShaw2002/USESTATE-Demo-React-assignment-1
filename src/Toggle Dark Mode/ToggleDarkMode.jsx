import React, { useEffect, useState } from 'react'

export default function ToggleDarkMode({ setMetaData, currentMetaData }) {

    const myDetails = {
        qNumber: 2,
        title: "Toggle Dark Mode",
        description: "Create a button that toggles between: Light Mode, Dark Mode ~ Requirements: Change page background and text color. Button text should update based on current mode."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }

    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const [initMode, setMode] = useState(()=>{
        const activeMode=localStorage.getItem("initMode");
        
        return activeMode ? JSON.parse(activeMode) : isDarkMode;
    })
    
    useEffect(() => {
        localStorage.setItem("initMode", JSON.stringify(initMode));
        
        // This ensures the background and Tailwind classes apply seamlessly on page load too!
        document.body.style.backgroundColor = initMode ? '#222222' : '#ffffff';
        document.documentElement.classList.toggle('dark', initMode);
    }, [initMode])

    const toogleMode = () => {
        setMode(!initMode); // Now this function stays clean and simple!
    }

    // useEffect(()=>{
    //     localStorage.setItem("initMode",JSON.stringify(initMode));
    // },[initMode])
    
    

    // const toogleMode = () => {
    //     setMode(!initMode)
    //     console.log(initMode);

    //     document.body.style.backgroundColor = initMode ? '#ffffff' : '#222222';
    // }

    return (
        <>
            {/* <p style={{ color: initMode ? '#ffffff' : '#222222' }}>Current Active Mode: <strong>{(initMode ? 'dark' : 'light').toUpperCase()}</strong></p>
            <button onClick={toogleMode}>{initMode ? 'Light' : 'Dark'}</button> */}


            <div className="flex flex-col items-center justify-center p-8 rounded-2xl shadow-xl max-w-sm mx-auto border transition-all duration-300 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800">

                {/* Status Text Display */}
                <p className="text-sm font-semibold tracking-wide uppercase transition-colors duration-300 text-slate-500 dark:text-slate-400 mb-6">
                    Theme Status: <span className="font-black text-slate-800 dark:text-white">{(initMode ? 'dark' : 'light').toUpperCase()}</span>
                </p>

                {/* Action Button */}
                <button
                    onClick={toogleMode}
                    className="w-full py-3 px-6 font-bold text-sm rounded-xl tracking-wide shadow-md active:scale-98 transition-all duration-300 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                >
                    Switch to {initMode ? 'Light' : 'Dark'} Mode
                </button>

            </div>
        </>
    )
}
