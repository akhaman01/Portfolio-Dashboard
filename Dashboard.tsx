import React from 'react';
import Profile from "./Profile";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Achievements from "./Achievements";
import Stats from "./Stats";
import Contact from "./Contact";
import Header from "./Header";
import profileImage from '../assets/image/Amaan Pic.jpg';
import "../styles/Dashboard.css";

interface DashboardProps {
    activeSection: string;
}

const Dashboard: React.FC<DashboardProps> = ({ activeSection }) => {
    const renderSection = () => {
        switch (activeSection) {
            case 'profile':
                return (
                    <div className="section">
                        <Profile 
                            name="Amaan Akhtar"
                            title="Frontend Developer"
                            bio="Passionate about building modern web apps using React, TypeScript, javaScript and Node.js. I love creating user-friendly interfaces and solving complex problems with clean, efficient code."
                            image={profileImage}
                        />
                    </div>
                );
            case 'skills':
                return <Skills />;
            case 'experience':
                return <Experience />;
            case 'projects':
                return <Projects />;
            case 'achievements':
                return <Achievements />;
            case 'stats':
                return <Stats />;
            case 'contact':
                return <Contact />;
            default:
                return (
                    <div className="welcome-section">
                        <h1>Welcome to My Portfolio Dashboard</h1>
                        <p>Select a section from the sidebar to explore my work and skills.</p>
                    </div>
                );
        }
    };

    return (
        <div className="dashboard">
            <Header activeSection={activeSection} />
            <div className="dashboard-content">
                {renderSection()}
            </div>
        </div>
    );
};

export default Dashboard;