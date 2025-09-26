import React from 'react';
import '../styles/Projects.css';

interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    status: 'completed' | 'in-progress' | 'planned';
    github?: string;
    demo?: string;
}

const Projects: React.FC = () => {
    const projects: Project[] = [
        {
            id: 1,
            title: 'Survey-Website',
            description: '',
            technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
            status: 'completed',
            github: 'https://github.com/akhaman01/Survey-website',
            
        },
        {
            id: 2,
            title: 'Loan Dashboard',
            description: '',
            technologies: ['React', 'HTML', 'CSS', 'javaScript', 'API Integration'],
            status: 'completed',
            github: 'https://github.com/akhaman01/LoanDashboard'
        },
        {
            id: 3,
            title: 'Authentication Dashboard',
            description: '',
            technologies: ['React', 'API Integration', 'HTML', 'CSS', 'JavaScript'],
            status: 'completed',
            github: 'https://github.com/akhaman01/Authentication-dashboard'
        },
             {
            id: 4,
            title: 'Generate Password',
            description: '',
            technologies: ['React',  'HTML', 'CSS', 'JavaScript'],
            status: 'completed',
            github: 'https://github.com/akhaman01/Generate-Password'
        },

        {

            id: 5,
            title: 'Login Page',
            description: '',
            technologies: ['React',  'HTML', 'CSS', 'JavaScript'],
            status: 'completed',
            github: 'https://github.com/akhaman01/Login-Page'
        },
           {

            id: 6,
            title: 'ToDoList',
            description: '',
            technologies: ['React',  'HTML', 'CSS', 'JavaScript'],
            status: 'completed',
            github: 'https://github.com/akhaman01/ToDoList'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return '#28a745';
            case 'in-progress': return '#ffc107';
            case 'planned': return '#6c757d';
            default: return '#6c757d';
        }
    };

    return (
        <div className="projects-section">
            <h2>Projects</h2>
            <div className="projects-grid">
                {projects.map(project => (
                    <div key={project.id} className="project-card">
                        <div className="project-header">
                            <h3>{project.title}</h3>
                            <span 
                                className="project-status"
                                style={{ backgroundColor: getStatusColor(project.status) }}
                            >
                                {project.status.replace('-', ' ')}
                            </span>
                        </div>
                        <p className="project-description">{project.description}</p>
                        <div className="project-technologies">
                            {project.technologies.map(tech => (
                                <span key={tech} className="tech-tag">{tech}</span>
                            ))}
                        </div>
                        <div className="project-links">
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                    GitHub
                                </a>
                            )}
                            {project.demo && (
                                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;