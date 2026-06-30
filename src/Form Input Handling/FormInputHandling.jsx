import React, { useState, useEffect } from 'react';

export default function FormInputHandling({ setMetaData, currentMetaData }) {


    const myDetails = {
        qNumber: 7,
        title: "Registration Form Input Matrix",
        description: "A synchronized registration layout capturing multi-field inputs into a singular object state with real-time feedback compiling down below."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }


    const [formData, setFormData] = useState(() => {
        const savedData = localStorage.getItem("registration_form_data");
        return savedData ? JSON.parse(savedData) : { name: '', email: '', phone: '' };
    });


    useEffect(() => {
        localStorage.setItem("registration_form_data", JSON.stringify(formData));
    }, [formData]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };


    const handleClear = () => {
        setFormData({ name: '', email: '', phone: '' });
    };

    return (
        <div className="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-xl border border-slate-100">


            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                        Registration Form
                    </h3>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="text-[11px] font-bold text-rose-500 hover:text-rose-700 transition-colors uppercase tracking-wider"
                    >
                        Clear Form
                    </button>
                </div>


                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
                        Full Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                </div>


                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
                        Email Address
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="johndoe@example.com"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                </div>


                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
                        Phone Number
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                </div>
            </form>


            <div className="mt-6 pt-5 border-t-2 border-dashed border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Live Preview Feed (Saved)
                </h4>

                <div className="bg-slate-50 rounded-xl p-4 space-y-2 border border-slate-100">
                    <p className="text-sm text-slate-600 break-all">
                        <strong className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Captured Name:</strong>
                        {formData.name || <span className="text-slate-300 italic">Awaiting input...</span>}
                    </p>
                    <p className="text-sm text-slate-600 break-all">
                        <strong className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Captured Email:</strong>
                        {formData.email || <span className="text-slate-300 italic">Awaiting input...</span>}
                    </p>
                    <p className="text-sm text-slate-600 break-all">
                        <strong className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Captured Phone:</strong>
                        {formData.phone || <span className="text-slate-300 italic">Awaiting input...</span>}
                    </p>
                </div>
            </div>

        </div>
    );
}