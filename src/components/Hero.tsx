import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaFileDownload } from 'react-icons/fa';
import { HiArrowDown } from 'react-icons/hi';
import VantaNet from './VantaNet';

const Hero = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black transition-all duration-500">
            {/* Vanta Net Background */}
            <div className="absolute inset-0 z-0">
                <VantaNet />
            </div>

            {/* 75% Black Overlay */}
            <div className="absolute inset-0 bg-black/60 z-[1]"></div>

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left space-y-8"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.8 }}
                            className="inline-block"
                        >
                            <span className="px-4 py-2 rounded-full bg-white/5 backdrop-blur-md text-sm font-semibold text-cyan-400 border border-white/10">
                                👋 Welcome to my portfolio
                            </span>
                        </motion.div>

                        <motion.h1
                            className="text-6xl md:text-8xl font-black mb-6 leading-tight text-white"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Hi, I'm{' '}
                            <span className="text-gradient-modern">Mark Villanueva</span>
                        </motion.h1>

                        <motion.p
                            className="text-2xl md:text-3xl text-gray-300 font-bold"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            Web Developer - Graphic Artist - User Experience Designer
                        </motion.p>

                        <motion.p
                            className="text-lg text-gray-400 max-w-xl leading-relaxed mx-auto lg:mx-0 font-medium"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                        >
                            Crafting beautiful, functional, and user-centered digital experiences
                            that make a difference. Let's build something amazing together.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            className="flex flex-wrap gap-4 justify-center lg:justify-start"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                        >
                            <button
                                onClick={() => scrollToSection('portfolio')}
                                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl font-bold text-white shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1 relative overflow-hidden"
                            >
                                <span className="relative z-10">View My Work</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="px-8 py-4 bg-white/5 backdrop-blur-lg rounded-2xl font-bold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-white/10"
                            >
                                Let's Connect
                            </button>
                            <a
                                href="https://drive.google.com/file/d/1sGLBFjTxFLHrreoKrzS_QCoC_mUo2L0O/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-lg rounded-2xl font-bold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-white/10"
                            >
                                <FaFileDownload className="text-xl" />
                                <span>Resume</span>
                            </a>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="flex gap-4 justify-center lg:justify-start"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 0.8 }}
                        >
                            {[
                                { Icon: FaGithub, href: 'https://github.com', color: 'hover:text-purple-400' },
                                { Icon: FaLinkedin, href: 'https://linkedin.com', color: 'hover:text-cyan-400' },
                                { Icon: FaTwitter, href: 'https://twitter.com', color: 'hover:text-pink-400' }
                            ].map(({ Icon, href, color }, index) => (
                                <motion.a
                                    key={href}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`p-4 bg-white/5 backdrop-blur-md rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${color} border border-white/10 text-white`}
                                    whileHover={{ rotate: 5 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1 + index * 0.1 }}
                                >
                                    <Icon className="text-2xl" />
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Hero Image Container */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative">
                            {/* Glow Effects */}
                            <div className="absolute inset-0 bg-cyan-500/20 rounded-[2rem] blur-3xl animate-pulse"></div>
                            <div className="absolute inset-0 bg-purple-500/10 rounded-[2rem] blur-2xl"></div>

                            {/* Image Wrapper */}
                            <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-[2rem] p-4 border border-white/10 shadow-2xl">
                                <div className="aspect-square bg-gray-800/50 rounded-[1.5rem] overflow-hidden">
                                    <img
                                        src="/mark-head.png"
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <button
                    onClick={() => scrollToSection('about')}
                    className="p-3 bg-white/5 backdrop-blur-md rounded-full hover:bg-white/10 transition-all border border-white/10 group text-white"
                >
                    <HiArrowDown className="text-2xl group-hover:text-cyan-400 transition-colors" />
                </button>
            </motion.div>
        </section>
    );
};

export default Hero;
