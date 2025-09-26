import React from 'react';
import '../styles/Experience.css';

interface ExperienceItem {
    id: number;
    company: string;
    position: string;
    duration: string;
    description: string[];
    technologies: string[];
    type: 'work' | 'education' | 'certification';
}

const Experience: React.FC = () => {
    const experiences: ExperienceItem[] = [
        {
            id: 1,
            company: 'Texala Technologies',
            position: 'Frontend Developer',
            duration: '2024 - Present',
            description: [
                'Developed responsive web applications using React and TypeScript',
                'Collaborated with cross-functional teams to deliver high-quality products',
                'Optimized application performance resulting in 40% faster load times'
            ],
            technologies: ['React', 'TypeScript', 'CSS3', 'Git', "javaScript", 'HTML', 'CSS'],
            type: 'work'
        },
    
        {
            id: 2,
            company: 'Bundelkhand Institute of Engineering and technology',
            position: 'Bachelor of Mechanical Engineering',
            duration: '2020 - 2024',
            description: [
                'Graduated with First Class Honors',
                'Specialized in Web Development and Software Engineering',
                'Led multiple group projects and presentations'
            ],
            technologies: ['DSA', 'C++', 'React', 'Javascript'],
            type: 'education'
        }
    ];

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'work': return '💼';
            case 'education': return '🎓';
            case 'certification': return '🏆';
            default: return '📋';
        }
    };

    return (
        <div className="experience-section">
            <h2>Experience & Education</h2>
            <div className="timeline">
                {experiences.map((exp, index) => (
                    <div key={exp.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                        <div className="timeline-content">
                            <div className="timeline-header">
                                <span className="timeline-icon">{getTypeIcon(exp.type)}</span>
                                <div className="timeline-info">
                                    <h3>{exp.position}</h3>
                                    <h4>{exp.company}</h4>
                                    <span className="timeline-duration">{exp.duration}</span>
                                </div>
                            </div>
                            <ul className="timeline-description">
                                {exp.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                            <div className="timeline-technologies">
                                {exp.technologies.map(tech => (
                                    <span key={tech} className="tech-badge">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Experience;