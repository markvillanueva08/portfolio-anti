import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    category: string;
    technologies: string[];
    liveUrl: string;
    githubUrl: string;
}

const Portfolio = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [selectedCategory, setSelectedCategory] = useState('All');

    const projects: Project[] = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'A full-featured online shopping platform with cart, checkout, and payment integration.',
            image: '/project1.png',
            category: 'Web App',
            technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            liveUrl: 'https://example.com',
            githubUrl: 'https://github.com',
        },
        {
            id: 2,
            title: 'Task Management Dashboard',
            description: 'Collaborative task management tool with real-time updates and team features.',
            image: '/project2.png',
            category: 'Web App',
            technologies: ['React', 'TypeScript', 'Firebase', 'TailwindCSS'],
            liveUrl: 'https://example.com',
            githubUrl: 'https://github.com',
        },
        {
            id: 3,
            title: 'Weather Application',
            description: 'Beautiful weather app with location-based forecasts and interactive maps.',
            image: '/project3.png',
            category: 'Mobile App',
            technologies: ['React Native', 'API Integration', 'Geolocation'],
            liveUrl: 'https://example.com',
            githubUrl: 'https://github.com',
        },
        {
            id: 4,
            title: 'Portfolio Website',
            description: 'Modern portfolio website with smooth animations and responsive design.',
            image: '/project1.png',
            category: 'Website',
            technologies: ['React', 'Framer Motion', 'TailwindCSS'],
            liveUrl: 'https://example.com',
            githubUrl: 'https://github.com',
        },
        {
            id: 5,
            title: 'Social Media Dashboard',
            description: 'Analytics dashboard for tracking social media metrics across platforms.',
            image: '/project2.png',
            category: 'Web App',
            technologies: ['React', 'Chart.js', 'REST API'],
            liveUrl: 'https://example.com',
            githubUrl: 'https://github.com',
        },
        {
            id: 6,
            title: 'Blog Platform',
            description: 'Content management system with markdown support and SEO optimization.',
            image: '/project3.png',
            category: 'Website',
            technologies: ['Next.js', 'MDX', 'PostgreSQL'],
            liveUrl: 'https://example.com',
            githubUrl: 'https://github.com',
        },
    ];

    const categories = ['All', 'Web App', 'Mobile App', 'Website'];

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(project => project.category === selectedCategory);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="portfolio" className="py-20 px-6 lg:px-8 relative overflow-hidden bg-gray-950">
            {/* Background Elements */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        My <span className="text-gradient">Work</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto font-medium">
                        Here are some of my recent projects that showcase my skills and passion for development.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${selectedCategory === category
                                ? 'bg-gradient-to-r from-cyan-400 to-purple-400 text-white shadow-lg'
                                : 'glass-effect text-gray-300 hover:bg-white/10'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="group relative glass-effect rounded-2xl overflow-hidden shadow-lg border border-white/5"
                        >
                            {/* Project Image */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
                            </div>

                            {/* Project Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-gradient transition-all">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2 font-medium">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 bg-white/5 rounded-full text-xs text-cyan-300 border border-white/10 font-bold"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex gap-4">
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-sm font-bold text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
                                    >
                                        <FaExternalLinkAlt />
                                        Live Demo
                                    </a>
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg text-sm font-bold text-white hover:bg-white/10 transition-all border border-white/10"
                                    >
                                        <FaGithub />
                                        Code
                                    </a>
                                </div>
                            </div>

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-500/30 rounded-2xl transition-all duration-300 pointer-events-none"></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;
