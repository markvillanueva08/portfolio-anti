const ScrollingWords = () => {
    const words = ["DELIVER", "DESIGN", "DEVELOP"];

    return (
        <div className="relative w-full overflow-hidden py-12 bg-transparent z-10">
            {/* Scrolling Container */}
            <div className="flex gap-20 animate-scroll-left w-max">
                {/* First set */}
                {words.map((word, index) => (
                    <span
                        key={`first-${index}`}
                        className="text-9xl font-black whitespace-nowrap text-white/10 tracking-wider"
                    >
                        {word}
                    </span>
                ))}
                {/* Duplicate for seamless loop */}
                {words.map((word, index) => (
                    <span
                        key={`second-${index}`}
                        className="text-9xl font-black whitespace-nowrap text-white/10 tracking-wider"
                    >
                        {word}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default ScrollingWords;
