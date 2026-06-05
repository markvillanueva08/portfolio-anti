import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaFacebook } from 'react-icons/fa';

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [botcheck, setBotcheck] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
        if (!accessKey) {
            setSubmitStatus('error');
            setErrorMessage('Web3Forms Access Key is missing. Please set VITE_WEB3FORMS_ACCESS_KEY in your .env file.');
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');
        setErrorMessage('');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    subject: `New Portfolio Message from ${formData.name}`,
                    from_name: 'Portfolio Contact Form',
                    botcheck: botcheck ? 'yes' : undefined
                })
            });

            const data = await response.json();

            if (data.success) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setBotcheck(false);
                // Reset status after 4 seconds
                setTimeout(() => setSubmitStatus('idle'), 4000);
            } else {
                setSubmitStatus('error');
                setErrorMessage(data.message || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            setSubmitStatus('error');
            setErrorMessage('Network error. Please check your internet connection and try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 px-6 lg:px-8 relative overflow-hidden transition-all duration-700 bg-gray-950">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto font-medium">
                        Have a project in mind or just want to chat? Feel free to reach out!
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-6 text-white">Let's Connect</h3>
                            <p className="text-gray-400 mb-8 font-medium">
                                I'm always open to discussing new projects, creative ideas, or opportunities
                                to be part of your vision. Let's create something amazing together!
                            </p>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-4">
                            <motion.div
                                whileHover={{ x: 10 }}
                                className="flex items-center gap-4 glass-effect p-4 rounded-xl shadow-md border border-white/5"
                            >
                                <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white">
                                    <FaEnvelope className="text-xl" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Email</p>
                                    <p className="font-bold text-white">markanthonyvillanueva1221@gmail.com</p>
                                </div>
                            </motion.div>


                            <motion.div
                                whileHover={{ x: 10 }}
                                className="flex items-center gap-4 glass-effect p-4 rounded-xl shadow-md border border-white/5"
                            >
                                <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white">
                                    <FaMapMarkerAlt className="text-xl" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Location</p>
                                    <p className="font-bold text-white">General Trias, Cavite</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <p className="text-sm text-gray-500 mb-4 font-bold uppercase tracking-wider">Follow me on social media</p>
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/markvillanueva08   "
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 glass-effect-modern rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110 text-white shadow-md border border-white/10"
                                >
                                    <FaGithub className="text-2xl" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/mark-anthony-medrano-villanueva/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 glass-effect-modern rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110 text-white shadow-md border border-white/10"
                                >
                                    <FaLinkedin className="text-2xl" />
                                </a>
                                <a
                                    href="https://www.facebook.com/markanthony.villanueva.10/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 glass-effect-modern rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110 text-white shadow-md border border-white/10"
                                >
                                    <FaFacebook className="text-2xl" />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-effect-modern rounded-2xl p-8 space-y-6 shadow-xl border border-white/10">
                            {!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY && (
                                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm space-y-2">
                                    <div className="flex items-center gap-2 font-bold text-amber-400">
                                        <span>⚠️ Developer Mode Note</span>
                                    </div>
                                    <p className="leading-relaxed text-left">
                                        To receive submissions directly in your email, set up a free key at{' '}
                                        <a
                                            href="https://web3forms.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline hover:text-white font-bold transition-colors"
                                        >
                                            web3forms.com
                                        </a>{' '}
                                        and add it to your <code className="bg-black/30 px-1.5 py-0.5 rounded font-mono text-xs">.env</code> file as <code className="bg-black/30 px-1.5 py-0.5 rounded font-mono text-xs text-amber-300">VITE_WEB3FORMS_ACCESS_KEY</code>.
                                    </p>
                                </div>
                            )}
                            <div>
                                <label htmlFor="name" className="block text-sm font-bold mb-2 text-white">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 transition-all text-white placeholder:text-gray-500"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-bold mb-2 text-white">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 transition-all text-white placeholder:text-gray-500"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold mb-2 text-white">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 transition-all resize-none text-white placeholder:text-gray-500"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            {/* Honeypot field for spam bots */}
                            <input
                                type="checkbox"
                                name="botcheck"
                                className="hidden"
                                style={{ display: 'none' }}
                                checked={botcheck}
                                onChange={(e) => setBotcheck(e.target.checked)}
                            />

                            {submitStatus === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm font-medium text-left"
                                >
                                    {errorMessage || 'An error occurred while sending your message. Please try again.'}
                                </motion.div>
                            )}

                            <motion.button
                                type="submit"
                                disabled={isSubmitting}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 ${isSubmitting
                                    ? 'bg-gray-600 cursor-not-allowed'
                                    : submitStatus === 'success'
                                        ? 'bg-green-600 shadow-lg shadow-green-500/50'
                                        : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/50'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <motion.div
                                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        />
                                        Sending...
                                    </span>
                                ) : submitStatus === 'success' ? (
                                    '✓ Message Sent!'
                                ) : (
                                    'Send Message'
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
