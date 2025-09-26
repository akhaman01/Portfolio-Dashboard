import React from 'react';
import "../styles/Profile.css";

interface ProfileProps {
    name: string;
    title: string;
    bio: string;
    image: string;
}

const Profile: React.FC<ProfileProps> = ({name, title, bio, image}) => {
    const socialLinks = [
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/amaan-akhtar-95aaa4209/', icon: '💼' },
        { name: 'GitHub', url: 'https://github.com/akhaman01', icon: '💻' },
        { name: 'Twitter', url: 'https://twitter.com/amaan_akhtar', icon: '🐦' },
        { name: 'Email', url: 'https://mail.akhtarab0100@gmail.com/mail/u/0/#inbox', icon: '📧' }
    ];

    const quickStats = [
        { label: 'Experience', value: '1+ Years' },
        { label: 'Projects', value: '20+' },
        { label: 'Technologies', value: '12+' }
    ];

    return (
        <div className="profile-container">
            <div className="profile-card">
                <div className="profile-header">
                    <img src={image} alt={`${name}'s profile`} className="profile-img" />
                    <div className="profile-info">
                        <h2 className="profile-name">{name}</h2>
                        <h4 className="profile-title">{title}</h4>
                        <div className="profile-location">
                            <span className="location-icon">📍</span>
                            <span>New Delhi</span>
                        </div>
                    </div>
                </div>
                
                <p className="profile-bio">{bio}</p>
                
                <div className="quick-stats">
                    {quickStats.map((stat, index) => (
                        <div key={index} className="stat-item">
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
                
                <div className="social-links">
                    {socialLinks.map((link, index) => (
                        <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="social-link">
                            <span className="social-icon">{link.icon}</span>
                            <span className="social-name">{link.name}</span>
                        </a>
                    ))}
                </div>
                
                <button className="download-cv-btn" onClick={() => {
                    const link = document.createElement('a');
                    link.href = 'file:/C:/Users/AAkhtar/Downloads/Amaan%20-%20Resume%20-%20Experienced.pdf';
                    link.download = 'Amaan_Resume_Experienced.pdf';
                    link.click();
                }}>
                    <span>📄</span>
                    Download CV
                </button>
            </div>
        </div>
    )
};

export default Profile;