'use client';

import { useState } from 'react';
import Form from 'next/form'

export default function WaitlistForm() {
    const [formData, setFormData] = useState({
        firstName: '',
        email: '',
        interests: [] as string[],
        learning: false,
        presales: false,
        tokenizing: false
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const interestOptions = [
        'Music Catalogs',
        'Agriculture',
        'Intellectual Property',
        'Real Estate',
        'Movies',
        'Startups'
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error state when user starts typing
        if (submitStatus === 'error') {
            setSubmitStatus('idle');
        }
    };

    const handleInterestToggle = (interest: string) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const handleCheckboxChange = (field: 'learning' | 'presales' | 'tokenizing') => {
        setFormData(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const validateForm = () => {
        if (!formData.firstName.trim()) {
            return 'Please provide your first name';
        }
        if (!formData.email.trim()) {
            return 'Email address is required';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            return 'Please enter a valid email address';
        }
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validateForm();
        if (validationError) {
            alert(validationError);
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const response = await fetch('/api/waitlist', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({
                    firstName: '',
                    email: '',
                    interests: [],
                    learning: false,
                    presales: false,
                    tokenizing: false
                });
            } else {
                setSubmitStatus('error');
                console.error('Form submission error:', result.error);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className='border-white border-t-2 border-b-2 md:border-2 md:rounded-xl lg:rounded-xl relative w-full'
            style={{ fontFamily: 'var(--font-atyp)' }}
        >
            <div className='absolute inset-0 bg-gray-800 md:rounded-xl lg:rounded-xl opacity-30'>
            </div>

            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
                <div className="mb-4 p-3 bg-[#DEE2F7]/12 border border-[#DEE2F7]/12 rounded-lg text-[#DEE2F7] text-sm">
                    ✅ Successfully registered! We'll contact you when we launch.
                </div>
            )}

            {submitStatus === 'error' && (
                <div className="mb-4 p-3 bg-[#DEE2F7]/12 border border-[#DEE2F7]/12 rounded-lg text-[#DEE2F7] text-sm">
                    ⚠️ Registration failed. Please check your information and try again.
                </div>
            )}

            <form onSubmit={handleSubmit} className='p-5 relative'>
                <h1 className='py-2 mb-3 font-bold text-3xl'>Get Early Access</h1>
                <div className='md:flex md:justify-between'>
                    <div className='md:w-[49.25%] sm:w-full text-[#DEE2F7] md:justify-start'>
                        <label className='text-[#DEE2F7]'>Your Name</label>
                        <br />
                        <input type="text" id="fname" name="firstName" placeholder='Enter your first name'
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className='mt-2 border-3 border-[#DEE2F7]/12 rounded-lg p-2  bg-[#DEE2F7]/12 w-full focus:outline-none focus:border-[#DEE2F7]'
                            required
                        /><br />
                    </div>
                    <div className='md:w-[49.25%] sm:w-full md:justify-end'>
                        <label className='text-[#DEE2F7]'>Contact Email</label><br />
                        <input
                            type="text"
                            id="email"
                            name="email"
                            placeholder='your.email@domain.com'
                            value={formData.email}
                            onChange={handleInputChange}
                            className='mt-2 border-3 border-[#DEE2F7]/12 rounded-lg p-2 bg-[#DEE2F7]/12  w-full focus:outline-none focus:border-[#DEE2F7]'
                            required
                        />
                    </div>
                </div>
                <h1 className='text-[#DEE2F7] text-sm font-bold py-4'> Areas of Interest
                    <span className="pl-2 text-[#def4f7] font-thin">(Select if applicable)</span>
                </h1>

                <div className={`w-full text-[#DEE2F7] rounded-lg border-2 transition-colors ${formData.tokenizing
                    ? 'border-[#DEE2F7] bg-[#DEE2F7]/8'
                    : 'border-[#DEE2F7]/16 bg-[#DEE2F7]/12'
                    }`}>
                    <button
                        type="button"
                        onClick={() => handleCheckboxChange('tokenizing')}
                        className="w-full px-4 py-4 font-bold text-sm md:text-md lg:text-md leading-[1.52] text-left flex items-center gap-2"
                    >
                        {formData.tokenizing && (
                            <svg className="w-6 h-6 bg-[#DEE2F7] rounded-lg" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M16.67 5.63L7.5 14.8L3.33 10.63L4.74 9.22L7.5 11.98L15.26 4.22L16.67 5.63Z" fill="black" />
                            </svg>
                        )}
                        Asset Digitization
                    </button>

                    {formData.tokenizing && (
                        <div className='px-4 pb-4 w-full'>
                            <div className='border-t border-[#DEE2F7]/30 pt-4'>
                                <p className='text-sm pb-3'> Select asset types you're considering</p>
                                <div className='flex flex-wrap gap-2'>
                                    {interestOptions.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => handleInterestToggle(option)}
                                            className={`px-2 py-2 rounded-lg border text-[11px] leading-[1.52] transition-colors ${formData.interests.includes(option)
                                                ? 'bg-[#DEE2F7]/8 border-[#DEE2F7] text-[#DEE2F7] flex items-center gap-2'
                                                : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/16 text-[#DEE2F7]'
                                                }`}
                                        >
                                            {formData.interests.includes(option) && (
                                                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                                    <path d="M16.67 5.63L7.5 14.8L3.33 10.63L4.74 9.22L7.5 11.98L15.26 4.22L16.67 5.63Z" fill="white" />
                                                </svg>
                                            )}
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>



                <div className='w-full flex gap-2 pt-3'>
                    <div className="flex w-full gap-3 md:justify-between lg:justify-between md:flex-row flex-col">
                        <button
                            type="button"
                            onClick={() => handleCheckboxChange('learning')}

                            className={`text-left w-full md:w-[50%] lg:w-[50%] px-4 py-4 rounded-lg border-2 font-bold text-sm md:text-md lg:text-md leading-[1.52] transition-colors 
                        ${formData.learning ?
                                    'bg-[#DEE2F7]/8 border-[#DEE2F7] text-[#DEE2F7] flex items-center gap-2'
                                    : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/16 text-[#DEE2F7]'
                                }`}
                        >
                            {formData.learning && (
                                <svg className="w-6 h-6 bg-[#DEE2F7] rounded-lg" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M16.67 5.63L7.5 14.8L3.33 10.63L4.74 9.22L7.5 11.98L15.26 4.22L16.67 5.63Z" fill="black" />
                                </svg>
                            )}
                            Exploring Digital Assets
                        </button>
                        <button
                            type="button"
                            onClick={() => handleCheckboxChange('presales')}

                            className={`text-left w-full md:w-[50%] lg:w-[50%] px-4 py-4 rounded-lg border-2 font-bold text-sm md:text-md lg:text-md leading-[1.52] transition-colors 
                        ${formData.presales ?
                                    'bg-[#DEE2F7]/12 border-[#DEE2F7] text-[#DEE2F7] flex items-center gap-2'
                                    : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/16 text-[#DEE2F7]'
                                }`}
                        >
                            {formData.presales && (
                                <svg className="w-6 h-6 bg-[#DEE2F7] rounded-lg" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M16.67 5.63L7.5 14.8L3.33 10.63L4.74 9.22L7.5 11.98L15.26 4.22L16.67 5.63Z" fill="black" />
                                </svg>
                            )}
                            Early Investment Opportunities
                        </button>
                    </div>
                </div>


                <br />
                <button
                    type="submit"
                    className='bg-white text-black font-bold rounded-3xl p-2 w-full'
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'PROCESSING...' : 'SECURE MY SPOT'}
                </button>
            </form>
        </div>

    )
}