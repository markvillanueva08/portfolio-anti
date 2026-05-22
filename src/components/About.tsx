import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaPhp,
    FaWordpress,
    FaRocket,
    FaTrello,
} from 'react-icons/fa';
import {
    SiOpenai,
    SiAnthropic,
    SiAsana,
    SiClickup,
    SiSemrush,
    SiElementor,
    SiYoast,
} from 'react-icons/si';
import { GiFrog } from 'react-icons/gi';
import { DiCoda } from 'react-icons/di';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const skills = [
        { name: 'Wordpress', icon: FaWordpress, color: 'text-blue-400' },
        { name: 'HTML', icon: FaHtml5, color: 'text-orange-400' },
        { name: 'CSS', icon: FaCss3Alt, color: 'text-blue-400' },
        { name: 'JAVASCRIPT', icon: FaJs, color: 'text-yellow-300' },
        { name: 'PHP', icon: FaPhp, color: 'text-purple-400' },
        { name: 'Screaming Frog', icon: GiFrog, color: 'text-green-400' },
        { name: 'Yoast SEO', icon: SiYoast, color: 'text-green-500' },
        { name: 'WP Rocket', icon: FaRocket, color: 'text-orange-300' },
        { name: 'Elementor', icon: SiElementor, color: 'text-pink-400' },
        { name: 'ChatGPT', icon: SiOpenai, color: 'text-teal-400' },
        { name: 'ClaudeAI', icon: SiAnthropic, color: 'text-purple-300' },
        { name: 'ASANA', icon: SiAsana, color: 'text-pink-300' },
        { name: 'Trello', icon: FaTrello, color: 'text-blue-400' },
        { name: 'ClickUp', icon: SiClickup, color: 'text-purple-500' },
        { name: 'SemRush', icon: SiSemrush, color: 'text-orange-500' },
        { name: 'CPANEL', icon: DiCoda, color: 'text-orange-400' },
    ];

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
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="about" className="py-20 px-6 lg:px-8 relative overflow-hidden bg-gray-950 transition-all duration-700">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Introduction */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="glass-effect rounded-2xl p-8 border border-white/10 shadow-lg">
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Hello! I'm a passionate developer
                            </h3>
                            <p className="text-gray-300 mb-4 leading-relaxed font-medium">
                                I specialize in building exceptional digital experiences that combine
                                beautiful design with powerful functionality. With a keen eye for detail
                                and a love for clean code, I transform ideas into reality.
                            </p>
                            <p className="text-gray-300 mb-4 leading-relaxed font-medium">
                                My journey in web development started several years ago, and I've been
                                constantly learning and evolving ever since. I'm passionate about creating
                                user-centered solutions that make a real impact.
                            </p>
                            <p className="text-gray-300 leading-relaxed font-medium">
                                When I'm not coding, you'll find me exploring new technologies,
                                contributing to open-source projects, or sharing knowledge with the
                                developer community.
                            </p>
                        </div>
                    </motion.div>

                    {/* Skills Grid */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        <h3 className="text-2xl font-bold mb-6 text-white">Skills & Tools</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {skills.map((skill, index) => {
                                const Icon = skill.icon;
                                return (
                                    <motion.div
                                        key={skill.name}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.05, rotate: 2 }}
                                        className="glass-effect rounded-xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer group shadow-md"
                                    >
                                        <Icon className={`text-5xl ${skill.color} group-hover:scale-110 transition-transform`} />
                                        <span className="text-sm font-bold text-gray-300 text-center">{skill.name}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
