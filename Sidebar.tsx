import React from 'react';
import "../styles/Sidebar.css";

interface SidebarProps {
    activeSection: string;
    onSectionChange: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
    const menuItems = [
        { id: 'profile', label: 'Profile', icon: '👤' },
        { id: 'skills', label: 'Skills', icon: '⚡' },
        { id: 'experience', label: 'Experience', icon: '💼' },
        { id: 'projects', label: 'Projects', icon: '🚀' },
        { id: 'achievements', label: 'Achievements', icon: '🏆' },
        { id: 'stats', label: 'Statistics', icon: '📊' },
        { id: 'contact', label: 'Contact', icon: '📧' }
    ];

    const handleClick = (sectionId: string) => {
        console.log('Clicking section:', sectionId);
        onSectionChange(sectionId);
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h3>Navigation</h3>
            </div>
            <ul className="sidebar-menu">
                {menuItems.map(item => (
                    <li 
                        key={item.id}
                        className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
                        onClick={() => handleClick(item.id)}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="menu-icon">{item.icon}</span>
                        <span className="menu-label">{item.label}</span>
                    </li>
                ))}
            </ul>
        </aside>
    );
};

export default Sidebar;