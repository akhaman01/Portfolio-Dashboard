import React from 'react';
import '../styles/Header.css';

interface HeaderProps {
    activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
    const getSectionTitle = () => {
        switch (activeSection) {
            case 'profile': return 'Profile Overview';
            case 'skills': return 'Technical Skills';
            case 'projects': return 'Project Portfolio';
            case 'stats': return 'Career Statistics';
            case 'contact': return 'Get In Touch';
            default: return 'Portfolio Dashboard';
        }
    };

    const getSectionDescription = () => {
        switch (activeSection) {
            case 'profile': return 'Learn more about my background and experience';
            case 'skills': return 'Explore my technical expertise and proficiency levels';
            case 'projects': return 'Discover my latest work and achievements';
            case 'stats': return 'View my professional milestones and metrics';
            case 'contact': return 'Connect with me for opportunities and collaborations';
            default: return 'Welcome to my professional portfolio';
        }
    };

    return (
        <div className="header-section">
            <div className="header-content">
                <h1 className="header-title">{getSectionTitle()}</h1>
                <p className="header-description">{getSectionDescription()}</p>
            </div>
            <div className="header-decoration">
                <div className="decoration-circle"></div>
                <div className="decoration-circle"></div>
                <div className="decoration-circle"></div>
            </div>
        </div>
    );
};

export default Header;