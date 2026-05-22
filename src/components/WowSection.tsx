import { motion } from 'framer-motion';

const WowSection = () => {
    const theme = 'dark';

    return (
        <section className="relative w-full h-[400px] overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-500">
            {/* Animated gradient background */}
            <div className="absolute inset-0 opacity-20 dark:opacity-40">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-cyan-500/30 to-pink-500/30 animate-gradient"></div>
            </div>

            {/* Floating 3D geometric shapes */}
            <div className="absolute inset-0 flex items-center justify-center perspective-[1000px]">
                {/* Large rotating cube effect */}
                <motion.div
                    className="absolute"
                    animate={{
                        rotateY: [0, 360],
                        rotateX: [0, 360],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    <div className="w-40 h-40 border-4 border-cyan-500/30 rounded-3xl backdrop-blur-sm bg-cyan-500/5"></div>
                </motion.div>

                {/* Orbiting circles */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        animate={{
                            rotate: [0, 360],
                        }}
                        transition={{
                            duration: 15 + i * 3,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{
                            width: 200 + i * 100,
                            height: 200 + i * 100,
                        }}
                    >
                        <motion.div
                            className="absolute top-0 left-1/2 transform -translate-x-1/2"
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.6, 0.3],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        >
                            <div
                                className={`w-4 h-4 rounded-full ${i % 3 === 0 ? 'bg-cyan-500' :
                                    i % 3 === 1 ? 'bg-purple-500' :
                                        'bg-pink-500'
                                    } shadow-lg blur-[1px]`}
                            ></div>
                        </motion.div>
                    </motion.div>
                ))}

                {/* Floating hexagons */}
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={`hex-${i}`}
                        className="absolute"
                        initial={{
                            x: Math.random() * 400 - 200,
                            y: Math.random() * 300 - 150,
                        }}
                        animate={{
                            y: [
                                Math.random() * 300 - 150,
                                Math.random() * 300 - 150,
                            ],
                            rotate: [0, 360],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            duration: 10 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div
                            className={`w-16 h-16 ${i % 3 === 0
                                ? 'border-cyan-500/40'
                                : i % 3 === 1
                                    ? 'border-purple-500/40'
                                    : 'border-pink-500/40'
                                } border-2`}
                            style={{
                                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                                backdropFilter: 'blur(10px)',
                            }}
                        ></div>
                    </motion.div>
                ))}

                {/* Pulsing rings */}
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={`ring-${i}`}
                        className="absolute rounded-full border-2"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                            scale: [0, 3, 3],
                            opacity: [0, 0.5, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: i * 1.3,
                            ease: "easeOut",
                        }}
                        style={{
                            width: 100,
                            height: 100,
                            borderColor: i % 3 === 0 ? 'rgba(34, 211, 238, 0.5)' :
                                i % 3 === 1 ? 'rgba(168, 85, 247, 0.5)' :
                                    'rgba(236, 72, 153, 0.5)',
                        }}
                    ></motion.div>
                ))}
            </div>

            {/* Animated gradient line at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-60"></div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={`particle-${i}`}
                        className={`absolute w-1 h-1 rounded-full ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}
                        initial={{
                            x: Math.random() * 1000,
                            y: 400 + 100,
                        }}
                        animate={{
                            y: -100,
                            opacity: [0, 0.8, 0],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            delay: i * 0.3,
                            ease: "linear",
                        }}
                    ></motion.div>
                ))}
            </div>
        </section>
    );
};

export default WowSection;
