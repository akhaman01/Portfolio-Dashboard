import React from 'react';
import '../styles/Skills.css';

interface Skill {
    name: string;
    level: number;
}

const Skills: React.FC = () => {
    const skills: Skill[] = [
        {name: "HTML", level: 80},
        {name: "React", level: 90},
        {name: "JavaScript", level: 80},
        {name: "CSS", level: 75},
        {name: "TypeScript", level: 56},
    ];

    return (
        <div className="skills-section">
            <h2>Skills</h2>
            <div className="skills-grid">
                {skills.map((skill) => (
                    <div key={skill.name} className="skill-item">
                        <div className="skill-header">
                            <span className="skill-name">{skill.name}</span>
                            <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                            <div 
                                className="skill-progress" 
                                style={{ width: `${skill.level}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Skills;
