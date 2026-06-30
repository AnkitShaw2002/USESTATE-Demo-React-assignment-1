import React, { useState, useEffect } from 'react';

export default function MultiStepForm({ setMetaData, currentMetaData }) {

   
    const myDetails = {
        qNumber: 10,
        title: "Multi-Step Wizard Matrix",
        description: "A 3-step progressive onboarding form that preserves user input states during bidirectional traversal and compiles a final confirmation matrix."
    };

    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
        setTimeout(() => {
            setMetaData(myDetails);
        }, 0);
    }

    
    const [step, setStep] = useState(() => {
        const savedStep = localStorage.getItem("wizard_step");
        return savedStep ? JSON.parse(savedStep) : 1;
    });

   
    const [formData, setFormData] = useState(() => {
        const savedFormData = localStorage.getItem("wizard_form_data");
        return savedFormData ? JSON.parse(savedFormData) : {
            firstName: '',
            lastName: '',
            email: '',
            street: '',
            city: '',
            zipCode: ''
        };
    });

     
    useEffect(() => {
        localStorage.setItem("wizard_step", JSON.stringify(step));
    }, [step]);

    useEffect(() => {
        localStorage.setItem("wizard_form_data", JSON.stringify(formData));
    }, [formData]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    
    const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    
    const handleFormSubmit = () => {
        alert("Registration Submitted! 🎉");
        localStorage.removeItem("wizard_step");
        localStorage.removeItem("wizard_form_data");
        setStep(1);
        setFormData({ firstName: '', lastName: '', email: '', street: '', city: '', zipCode: '' });
    };

    return (
        <div className="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
            
            
            <div className="flex items-center justify-between mb-8 relative">
                <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-100 -translate-y-1/2 z-0" />
                
                {[1, 2, 3].map((num) => (
                    <div 
                        key={num}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-all duration-300 ${
                            step >= num 
                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                                : 'bg-slate-100 text-slate-400'
                        }`}
                    >
                        {num}
                    </div>
                ))}
            </div>

            
            <div className="min-h-[220px]">
                
              
                {step === 1 && (
                    <div className="space-y-4 animate-fadeIn">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step 1: Personal Details</h3>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">First Name</label>
                            <input 
                                type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Last Name</label>
                            <input 
                                type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Email Address</label>
                            <input 
                                type="email" name="email" value={formData.email} onChange={handleChange} placeholder="johndoe@example.com"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            />
                        </div>
                    </div>
                )}

                
                {step === 2 && (
                    <div className="space-y-4 animate-fadeIn">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step 2: Address Details</h3>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Street Address</label>
                            <input 
                                type="text" name="street" value={formData.street} onChange={handleChange} placeholder="123 Main St"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">City</label>
                                <input 
                                    type="text" name="city" value={formData.city} onChange={handleChange} placeholder="New York"
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Zip Code</label>
                                <input 
                                    type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="10001"
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                />
                            </div>
                        </div>
                    </div>
                )}

              
                {step === 3 && (
                    <div className="space-y-4 animate-fadeIn">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step 3: Confirmation Summary</h3>
                        
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm text-slate-600">
                            <div>
                                <strong className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Account Details</strong>
                                <p className="font-semibold text-slate-700">{formData.firstName} {formData.lastName}</p>
                                <p className="text-xs text-slate-500">{formData.email || 'No email provided'}</p>
                            </div>
                            <div className="border-t border-slate-200/60 pt-2.5">
                                <strong className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Mailing Address</strong>
                                <p className="font-semibold text-slate-700">{formData.street || 'No address provided'}</p>
                                <p className="text-xs text-slate-500">
                                    {formData.city ? `${formData.city}, ` : ''}{formData.zipCode}
                                </p>
                            </div>
                        </div>
                        
                        <button 
                            onClick={handleFormSubmit}
                            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-100"
                        >
                            Submit Registration
                        </button>
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-50">
                <button
                    onClick={prevStep}
                    disabled={step === 1}
                    className="px-4 py-2 text-xs font-bold rounded-xl text-slate-600 hover:bg-slate-50 border border-slate-200/60 disabled:opacity-0 transition-all duration-150"
                >
                    ← Back
                </button>
                
                {step < 3 && (
                    <button
                        onClick={nextStep}
                        className="px-5 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 transition-all duration-150"
                    >
                        Continue →
                    </button>
                )}
            </div>

        </div>
    );
}