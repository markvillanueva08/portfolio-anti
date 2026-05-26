import { FaHeart } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-8 px-6 lg:px-8 border-t border-white/5 transition-all duration-700 bg-gray-950">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm text-center md:text-left font-medium">
                        © {currentYear} Mark Anthony Villanueva. All rights reserved.
                    </p>

                    <p className="text-gray-500 text-sm flex items-center gap-2 font-medium">
                        Made with <FaHeart className="text-red-500 animate-pulse" /> using React & TailwindCSS
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
