import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        queryType: '',
        message: '',
        consent: false
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
        // Clear success message when user starts typing again
        if (isSubmitted) {
            setIsSubmitted(false);
        }
    }

    function handleSubmit(e) {
        e.preventDefault();
        
        // Validation logic will go here
        const newErrors = {};
        
        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }
        
        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        if (!formData.queryType) {
            newErrors.queryType = 'Please select a query type';
        }
        
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }
        
        if (!formData.consent) {
            newErrors.consent = 'You must consent to being contacted';
        }
        
        setErrors(newErrors);
        
        // If no errors, form is valid
        if (Object.keys(newErrors).length === 0) {
            console.log('Form submitted:', formData);
            // Show success message
            setIsSubmitted(true);
            // Here you would typically send data to a server
            
            // Reset form after successful submission
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                queryType: '',
                message: '',
                consent: false
            });
        }
    }

    return (
        <main className="page">
            <section className="card">
                <h1 className="title">Contact Us</h1>

                {isSubmitted && (
                    <div className="success-message">
                        ✅ Η φόρμα έχει σταλεί επιτυχώς!
                    </div>
                )}

                <form className="form" onSubmit={handleSubmit}>
                    <div className="row-2">
                        <div className="field">
                            <label htmlFor="firstName">
                                First Name <span className= "req">*</span>
                            </label>
                            <input 
                                id="firstName" 
                                name="firstName" 
                                type="text" 
                                value={formData.firstName}
                                onChange={handleChange}
                                className={errors.firstName ? 'error' : ''}
                            />
                            {errors.firstName && <span className="error">{errors.firstName}</span>}
                        </div>
                        <div className="field">
                            <label htmlFor="lastName">
                                Last Name <span className="req">*</span>
                            </label>
                            <input 
                                id="lastName" 
                                name="lastName" 
                                type="text" 
                                value={formData.lastName}
                                onChange={handleChange}
                                className={errors.lastName ? 'error' : ''}
                            />
                            {errors.lastName && <span className="error">{errors.lastName}</span>}
                        </div>
                    </div>
                    
                    <div className="field span-2">
                        <label htmlFor="email">
                            Email Address <span className="req">*</span>
                        </label>
                        <input 
                            id="email" 
                            name="email" 
                            type="email" 
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>
                    
                    <div className="field">
                        <label htmlFor="Quiry type">
                            Quiry type <span className="req">*</span>
                        </label>
                        <div className="row-2">
                            <label className="radio-card">
                                <input 
                                    type="radio" 
                                    name="queryType" 
                                    value="general" 
                                    checked={formData.queryType === 'general'}
                                    onChange={handleChange}
                                />
                                <span>General Enquiry</span>
                            </label>
                            <label className="radio-card">
                                <input 
                                    type="radio" 
                                    name="queryType" 
                                    value="support" 
                                    checked={formData.queryType === 'support'}
                                    onChange={handleChange}
                                />
                                <span>Support Request</span>
                            </label>
                        </div>
                        {errors.queryType && <span className="error">{errors.queryType}</span>}
                    </div>
                    
                    <div className="field span-2">
                        <label htmlFor="message">
                            Message <span className="req">*</span>
                        </label>
                        <textarea 
                            id="message" 
                            name="message" 
                            value={formData.message}
                            onChange={handleChange}
                            className={errors.message ? 'error' : ''}
                        ></textarea>
                        {errors.message && <span className="error">{errors.message}</span>}
                    </div>
                    
                    <div className="field">
                        
                        <label className="checkbox">
                            <input 
                                type="checkbox" 
                                name="consent"
                                checked={formData.consent}
                                onChange={handleChange}
                            />
                            <span>I consent to being contacted by the team <span className="req">*</span></span>
                        </label>
                        {errors.consent && <span className="error">{errors.consent}</span>}
                    </div>

                    <button type="submit">Submit</button>

                </form>
            </section>
        </main>
    
    )
}
    
