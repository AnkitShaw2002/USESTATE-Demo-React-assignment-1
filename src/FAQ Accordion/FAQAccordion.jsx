import React, { useState, useEffect } from 'react';

export default function FaqAccordion({ setMetaData, currentMetaData }) {

    // 1. Dashboard Tab Metadata Setup
    const myDetails = {
        qNumber: 8,
        title: "FAQ Accordion Matrix",
        description: "An interactive FAQ framework utilizing mutually exclusive toggle states to ensure only one answer pane expands at any given interval."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }

    // 2. Mock Data Array for FAQs
    const faqData = [
        {
            id: 1,
            question: "What is React State?",
            answer: "State is a built-in React object used to store data or information about the component. A component's state can change over time; whenever it changes, the component automatically re-renders."
        },
        {
            id: 2,
            question: "How does the single-open accordion restriction work?",
            answer: "Instead of each row tracking its own true/false boolean, the parent tracks the unique 'ID' of the active row. When a new row is selected, the state changes to that ID, automatically forcing the previous row to collapse."
        },
        {
            id: 3,
            question: "Why avoid useEffect for updating parent metadata?",
            answer: "Updating parent state directly during a child render pass triggers a React loop crash. We bypass this cleanly by pushing the event execution to the next JavaScript engine microtask tick using a 0ms setTimeout."
        }
    ];

    const [activeId, setActiveId] = useState(() => {
        const savedId = localStorage.getItem("active_faq_id");
        return savedId !== null ? JSON.parse(savedId) : null;
    });


    useEffect(() => {
        localStorage.setItem("active_faq_id", JSON.stringify(activeId));
    }, [activeId]);

    const handleToggle = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <div className="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3 mb-4">
                Frequently Asked Questions
            </h3>

            <div className="space-y-3">
                {faqData.map((faq) => {
                    const isOpen = activeId === faq.id;

                    return (
                        <div
                            key={faq.id}
                            className="border border-slate-100 rounded-xl overflow-hidden transition-all duration-200"
                        >

                            <button
                                onClick={() => handleToggle(faq.id)}
                                className={`w-full flex justify-between items-center p-4 text-left font-bold text-sm transition-colors duration-200 focus:outline-none ${isOpen
                                        ? 'bg-indigo-50 text-indigo-700'
                                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                                    }`}
                            >
                                <span>{faq.question}</span>


                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2.5}
                                    stroke="currentColor"
                                    className={`w-4 h-4 transition-transform duration-200 shrink-0 ${isOpen ? 'transform rotate-180 text-indigo-600' : 'text-slate-400'
                                        }`}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>


                            <div
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-40 border-t border-slate-100/50 bg-white' : 'max-h-0'
                                    }`}
                            >
                                <p className="p-4 text-xs font-medium leading-relaxed text-slate-600">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}