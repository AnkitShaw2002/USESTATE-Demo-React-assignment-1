import React, { useState,useEffect } from 'react'

export default function CountApp({ setMetaData, currentMetaData }) {

    

    // Define your metadata details directly inside the function body
    const myDetails = {
        qNumber: 1,
        title: "Counter Application",
        description: "Create a counter with: Increment button , Decrement button, Reset button  ~ Requirements: Count should not go below 0. Use useState for managing count."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }


    const [count, setCount] = useState(()=>{
        const savedCounts=localStorage.getItem("count");
        return savedCounts ? JSON.parse(savedCounts):0
    })

    // const[input,setInput]=useState("");
    // const [editId,setEditId]=useState(null);


    useEffect(()=>{
        localStorage.setItem("count",JSON.stringify(count))
    },[count]); 



    const incrementClick = () => {
        if (count < 10) {
            setCount(count + 1)
        }
    };
    const decrementClick = () => {

        if (count > 0) {
            setCount(count - 1)
        }
    };

    const resetClick = () => {
        if (count !== 0) {
            setCount(0)
        }
    }

    return (
        <>

            {/* <h4>Count: {count}</h4>
            <button onClick={incrementClick}>+</button>
            <button onClick={decrementClick}>-</button>
            <button onClick={resetClick}>Reset</button> */}


            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-md border border-slate-100 max-w-sm mx-auto">
               
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Current Count
                </h4>
                <div className="text-5xl font-black text-slate-8xl text-slate-800 mb-6 tabular-nums">
                    {count}
                </div>

               
                <div className="flex items-center gap-3 w-full">
                    <button
                        onClick={decrementClick}
                        className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold rounded-lg text-lg transition-all duration-150"
                    >
                        -
                    </button>

                    <button
                        onClick={resetClick}
                        className="flex-1 py-2.5 bg-rose-50 hover:bg-rose-100 active:scale-95 text-rose-600 font-medium rounded-lg text-sm transition-all duration-150"
                    >
                        Reset
                    </button>

                    <button
                        onClick={incrementClick}
                        className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold rounded-lg text-lg shadow-sm shadow-indigo-200 transition-all duration-150"
                    >
                        +
                    </button>
                </div>
            </div>
        </>
    )
}
