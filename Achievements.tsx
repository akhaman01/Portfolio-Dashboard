import React from 'react';
import '../styles/Achievements.css';

interface Achievement {
    id: number;
    title: string;
    description: string;
    date: string;
    category: 'award' | 'certification' | 'milestone';
    icon: string;
}

const Achievements: React.FC = () => {
    const achievements: Achievement[] = [
        {
            id: 1,
            title: 'React Developer Certification',
            description: 'Completed advanced React development certification with distinction',
            date: '2023',
            category: 'certification',
            icon: '🏅'
        },
        {
            id: 2,
            title: 'Best Developer Award',
            description: 'Recognized as the best performing developer in the team',
            date: '2024',
            category: 'award',
            icon: '🏆'
        },
        {
            id: 3,
            title: '20+ Projects Completed',
            description: 'Successfully delivered over 50 web development projects',
            date: '2025',
            category: 'milestone',
            icon: '🚀'
        },
        {
            id: 4,
            title: 'Open Source Contributor',
            description: 'Active contributor to multiple open source projects on GitHub',
            date: '2024-2025',
            category: 'milestone',
            icon: '💻'
        }
    ];

    return (
        <div className="achievements-section">
            <h2>Achievements & Certifications</h2>
            <div className="achievements-grid">
                {achievements.map(achievement => (
                    <div key={achievement.id} className="achievement-card">
                        <div className="achievement-icon">{achievement.icon}</div>
                        <div className="achievement-content">
                            <h3>{achievement.title}</h3>
                            <p>{achievement.description}</p>
                            <div className="achievement-meta">
                                <span className={`category ${achievement.category}`}>
                                    {achievement.category}
                                </span>
                                <span className="date">{achievement.date}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Achievements;