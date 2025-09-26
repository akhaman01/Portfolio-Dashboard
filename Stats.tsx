import React from 'react';
import '../styles/Stats.css';

interface StatItem {
    label: string;
    value: number;
    unit: string;
    icon: string;
}

const Stats: React.FC = () => {
    const stats: StatItem[] = [
        { label: 'Projects Completed', value: 20, unit: '', icon: '🚀' },
        { label: 'Years Experience', value: 1, unit: '+', icon: '💼' },
        { label: 'Technologies', value: 12, unit: '', icon: '⚡' },
        { label: 'GitHub Commits', value: 500, unit: '+', icon: '📊' }
    ];

    return (
        <div className="stats-section">
            <h2>Statistics</h2>
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-content">
                            <div className="stat-value">
                                {stat.value}{stat.unit}
                            </div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Stats;