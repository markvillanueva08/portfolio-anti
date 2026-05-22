const ScrollingText = () => {
    const skills = [
        "⚛️ React",
        "📘 TypeScript",
        "🎨 Tailwind CSS",
        "🟢 Node.js",
        "▲ Next.js",
        "✨ Framer Motion",
        "🎯 UI/UX Design",
        "📱 Responsive Design",
        "⚡ JavaScript",
        "🎭 CSS3",
        "🌐 HTML5",
        "🔧 Git",
        "🔌 REST APIs",
        "🚀 Web Performance",
        "💻 Modern Web Development"
    ];

    return (
        <div className="relative w-full overflow-hidden bg-gradient-to-r from-purple-900/30 via-cyan-900/30 to-pink-900/30 py-16 border-y border-white/20">
            {/* Enhanced Gradient Overlays for fade effect */}
            <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-gray-950 via-gray-950/80 to-transparent z-10"></div>

            {/* Scrolling Container */}
            <div className="flex gap-10 animate-scroll-left">
                {/* First set of skills */}
                {skills.map((skill, index) => (
                    <div
                        key={`first-${index}`}
                        className="group relative flex items-center gap-4 px-10 py-6 glass-effect-modern rounded-3xl border-2 border-white/20 whitespace-nowrap shadow-2xl hover:scale-105 transition-transform duration-300"
                    >
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Content */}
                        <span className="relative text-3xl font-black tracking-tight text-gradient-modern drop-shadow-lg">
                            {skill}
                        </span>

                        {/* Decorative element */}
                        <span className="relative w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 shadow-lg shadow-purple-500/50"></span>
                    </div>
                ))}
                {/* Duplicate set for seamless loop */}
                {skills.map((skill, index) => (
                    <div
                        key={`second-${index}`}
                        className="group relative flex items-center gap-4 px-10 py-6 glass-effect-modern rounded-3xl border-2 border-white/20 whitespace-nowrap shadow-2xl hover:scale-105 transition-transform duration-300"
                    >
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Content */}
                        <span className="relative text-3xl font-black tracking-tight text-gradient-modern drop-shadow-lg">
                            {skill}
                        </span>

                        {/* Decorative element */}
                        <span className="relative w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 shadow-lg shadow-purple-500/50"></span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ScrollingText;
