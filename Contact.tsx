import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Reset form
        setFormData({ name: '', email: '', message: '' });
        alert('Message sent successfully!');
    };

    const contactInfo = [
        { label: 'Email', value: 'akhtarab0100@gmail.com', icon: '📧' },
        { label: 'Phone', value: '6390416315', icon: '📱' },
        { label: 'Location', value: 'New Delhi', icon: '📍' },
        { label: 'LinkedIn', value: 'https://www.linkedin.com/in/amaan-akhtar-95aaa4209/', icon: '💼' }
    ];

    return (
        <div className="contact-section">
            <h2>Contact Me</h2>
            <div className="contact-container">
                <div className="contact-info">
                    <h3>Get in Touch</h3>
                    <div className="contact-items">
                        {contactInfo.map((item, index) => (
                            <div key={index} className="contact-item">
                                <span className="contact-icon">{item.icon}</span>
                                <div>
                                    <div className="contact-label">{item.label}</div>
                                    <div className="contact-value">{item.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <form className="contact-form" onSubmit={handleSubmit}>
                    <h3>Send Message</h3>
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="submit-btn">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;