import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, FileText, MapPin, Sun, Moon } from 'lucide-react';

const Portfolio = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="relative min-h-screen bg-[#f5f5f5] dark:bg-black text-gray-900 dark:text-white font-sans selection:bg-gray-200 dark:selection:bg-white/30 transition-colors duration-300">

            {/* Theme Toggle */}
            <div className="absolute top-6 right-6 md:top-8 md:right-10 z-10">
                <button
                    onClick={() => setIsDark(!isDark)}
                    className="p-2 bg-white dark:bg-black rounded-full shadow-md border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition-all text-gray-600 dark:text-white"
                    aria-label="Toggle Theme"
                >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>

            <div className="max-w-[900px] mx-auto px-6 py-12 md:py-20 space-y-24">

                {/* --- Hero Section --- */}
                <section className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8">
                    <div className="space-y-6 flex-1">
                        <div className="space-y-2">
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
                                Kartikeya Hazela
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 dark:text-white/70 font-medium tracking-wide">
                                Cybersecurity Analyst & Full-Stack Developer
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <a href="https://github.com/KH104" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-black rounded-full shadow-sm border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/kartikeya-hazela-48142b230" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-black rounded-full shadow-sm border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white">
                                <Linkedin size={20} />
                            </a>
                            <a href="mailto:kartikeya104hazela@gmail.com" className="p-2 bg-white dark:bg-black rounded-full shadow-sm border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white">
                                <Mail size={20} />
                            </a>
                            <a href="Kartikeya-Hazela-Resume.pdf" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-black rounded-full shadow-sm border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white">
                                <FileText size={20} />
                            </a>
                        </div>
                    </div>
                </section>

                {/* --- About Section --- */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">About</h2>
                    <div className="bg-white dark:bg-black rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-white/20 space-y-4 transition-colors">
                        <p className="text-gray-600 dark:text-white/80 leading-relaxed">
                            Building Practical and Innovative Cybersecurity Solutions. Diving deep into threat-intelligence and
                            security focused automation. From backend development to deployment, I love building stuff that helps
                            others. Strong believer in practical, production-ready security.
                        </p>
                    </div>
                </section>

                {/* --- Work Experience Section --- */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Experience</h2>
                    <div className="relative border-l border-gray-200 dark:border-white/20 ml-3 space-y-8 pb-4">

                        {/* Experience Item 1 */}
                        <div className="relative pl-8">
                            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-white border-2 border-white dark:border-black"></span>
                            <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/20 dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-md transition-all">
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Renault Nissan Technology & Business Center</h3>
                                        <p className="text-gray-600 dark:text-white/70 font-medium">Cybersecurity and Data Automation Intern</p>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <span className="text-sm text-gray-500 dark:text-white/50 block">June 2025 - August 2025</span>
                                        <span className="inline-block mt-1 text-xs font-semibold px-2 py-1 bg-gray-100 dark:bg-white text-gray-600 dark:text-black rounded-md">On-Site</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-white/80 text-sm leading-relaxed">
                                    Leading initiatives and Contributed to the development of internal engineering automation platforms, with an emphasis on
                                    maintaining data accuracy, streamlining workflows, and ensuring regulatory adherence in automotive project settings.
                                </p>
                            </div>
                        </div>



                    </div>
                </section>

                {/* --- Projects Section --- */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Selected Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Project 1 */}
                        <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/20 dark:hover:border-white dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-md transition-all flex flex-col h-full group">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                                    Multi-Cloud Real-Time Fraud Detection Data Pipeline
                                </h3>
                            </div>
                            <p className="text-gray-600 dark:text-white/80 text-sm leading-relaxed mb-6 flex-grow">
                                Designed a multi-cloud real-time fraud detection pipeline using AWS, GCP, and Azure. The system streams
                                transaction data, applies rule-based fraud analysis using server less processing, and stores data across
                                distributed cloud storage services to ensure scalability, fault tolerance, and high availability.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">Python</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">React</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">AWS</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">GCP</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">Azure</span>
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/20 dark:hover:border-white dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-md transition-all flex flex-col h-full group">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                                    Student Enrollment and Attendance Management System
                                </h3>
                            </div>
                            <p className="text-gray-600 dark:text-white/80 text-sm leading-relaxed mb-6 flex-grow">
                                An automation-driven workflow solution that simplifies engineering data management by handling routine
                                processing tasks automatically, minimizing the need for manual effort.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">MySQL</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">Python</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">Flask</span>
                            </div>
                        </div>

                        {/* Project 3 */}
                        <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/20 dark:hover:border-white dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-md transition-all flex flex-col h-full group relative">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-white transition-colors pr-16 md:pr-0">
                                    AI-Based F1 Race Winner Prediction System
                                </h3>
                                <span className="inline-block flex-shrink-0 text-xs font-bold px-2 py-1 bg-blue-100 dark:bg-white text-blue-800 dark:text-black rounded-md ml-3 h-fit whitespace-nowrap">
                                    On Going
                                </span>
                            </div>
                            <p className="text-gray-600 dark:text-white/80 text-sm leading-relaxed mb-6 flex-grow">
                                Designed and developed an AI-powered race winner prediction system using historical Formula 1 data from the FastF1 API.
                                Built a structured feature engineering pipeline leveraging qualifying performance, grid position, driver and constructor statistics, and track-specific historical trends.
                                Trained an XGBoost multi-class classification model to predict race winners with probability distribution output.
                                The system includes feature importance analysis, cross-season validation, and a deployable prediction API for real-time race weekend inference.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">Python</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">XGBoost</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">FastF1 API</span>
                                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white rounded-md border border-transparent dark:border-white/20">Pandas</span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* --- Publications Section --- */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Publications</h2>
                    <div className="grid grid-cols-1 gap-6">
                        <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/20 dark:hover:border-white dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-md transition-all flex flex-col h-full group relative">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-white transition-colors pr-16 md:pr-0">
                                    Adaptive DDoS Attack Prevention Using Federated Deep Reinforcement
                                </h3>
                                <span className="inline-block flex-shrink-0 text-xs font-bold px-2 py-1 bg-blue-100 dark:bg-white text-blue-800 dark:text-black rounded-md ml-3 h-fit whitespace-nowrap">
                                    On Going
                                </span>
                            </div>
                            <div className="text-gray-600 dark:text-white/80 text-sm leading-relaxed space-y-2">
                                <p>• Engineered an adaptive DDoS protection framework that integrates Deep Reinforcement Learning with Federated Learning to support decentralized operation while preserving data privacy.</p>
                                <p>• Implemented a DRL-based agent capable of learning optimal real-time responses to changing attack behaviors, with effectiveness assessed through accuracy, response latency, and adaptability metrics.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- Education Section --- */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Education</h2>
                    <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/20 dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-md transition-all">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">SRM Institute of Science and Technology</h3>
                                <p className="text-gray-600 dark:text-white/70 font-medium">CSE with specialization in Cybersecurity</p>
                            </div>
                            <div className="text-left md:text-right">
                                <span className="text-sm text-gray-500 dark:text-white/50 block">2023 - Present</span>
                                <span className="inline-block mt-1 text-xs text-gray-500 dark:text-white/50 flex items-center gap-1 md:justify-end">
                                    <MapPin size={12} /> Chennai, Tamil Nadu
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            {/* --- Footer --- */}
            <footer className="border-t border-gray-200 dark:border-white/20 bg-white dark:bg-black transition-colors">
                <div className="max-w-[900px] mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-500 dark:text-white/50">
                        © {new Date().getFullYear()} Kartikeya Hazela. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-sm text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white transition-colors">Home</a>
                        <a href="#" className="text-sm text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white transition-colors">Uses</a>
                        <a href="#" className="text-sm text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white transition-colors">Resume</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Portfolio;
