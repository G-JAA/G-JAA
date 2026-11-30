"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [year, setYear] = useState("");
    const progressRef = useRef(null);

    const closeMenu = () => setMenuOpen(false);

    // Scroll Reveal Animation
    useEffect(() => {
        const revealElements = document.querySelectorAll(".reveal");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    // Scroll Progress Bar
    useEffect(() => {
        const onScroll = () => {
            const scrollTop = window.scrollY;
            const scrollHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${progress})`;
            }
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Automatic Footer Year
    useEffect(() => {
        setYear(String(new Date().getFullYear()));
    }, []);

    return (
        <>
    {/* Scroll Progress */}
    <div id="scroll-progress" ref={progressRef}
         className="fixed top-0 left-0 z-[100] h-1 w-full bg-purple-500">
    </div>

    {/* Navigation */}
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0b0715]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

            <a href="#home" className="text-xl font-extrabold gradient-text">
                AG<span className="text-white">.</span>
            </a>

            <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
                <a href="#home" className="hover:text-purple-400 transition">Home</a>
                <a href="#about" className="hover:text-purple-400 transition">About</a>
                <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
                <a href="#projects" className="hover:text-purple-400 transition">Projects</a>
                <a href="#education" className="hover:text-purple-400 transition">Education</a>
            </div>

            <a href="#contact"
               className="hidden rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-purple-500 md:block">
                Contact Me
            </a>

            <button id="menu-btn"
                    className="text-2xl text-white md:hidden"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((o) => !o)}>
                {menuOpen ? '✕' : '☰'}
            </button>
        </div>

        {/* Mobile Menu */}
        <div id="mobile-menu"
             className={`${menuOpen ? '' : 'hidden'} flex-col gap-5 border-t border-white/10 bg-[#0b0715] px-6 py-6 text-gray-300 md:hidden`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#education" onClick={closeMenu}>Education</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
    </nav>

    <main>

        {/* HERO SECTION */}
        <section id="home"
                 className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">

            {/* Background Decorations */}
            <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/20 blur-[120px]"></div>
            <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"></div>

            <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

                <div className="reveal active">
                    <p className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-widest text-purple-400">
                        <span className="h-px w-10 bg-purple-400"></span>
                        WELCOME TO MY PORTFOLIO
                    </p>

                    <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
                        Hi, I&apos;m <br />
                        <span className="gradient-text">Andrian Gallo.</span>
                    </h1>

                    <h2 className="mt-5 text-xl font-semibold text-gray-300 md:text-2xl">
                        IT Student <span className="text-purple-400">&</span> Programmer
                    </h2>

                    <p className="mt-6 max-w-lg leading-8 text-gray-400">
                        A passionate IT student who enjoys learning new
                        technologies, solving problems, and turning ideas
                        into meaningful digital experiences.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a href="#projects"
                           className="rounded-full bg-purple-600 px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-purple-500">
                            Explore My Work →
                        </a>

                        <a href="#about"
                           className="rounded-full gradient-border px-7 py-3.5 font-semibold transition hover:bg-white/10">
                            About Me
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-3 text-sm text-gray-400">
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-400"></span>
                        Always learning. Always growing.
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="reveal flex justify-center">
                    <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-purple-400/30 bg-purple-500/10 glow md:h-96 md:w-96">

                        <div className="absolute inset-5 rounded-full border border-dashed border-purple-400/30"></div>

                        <img src="/Image/joshy.jpg"
                                alt="Andrian Gallo"
                        className="h-56 w-56 rounded-full object-cover border-4 border-purple-400 shadow-2xl shadow-purple-900/50 md:h-72 md:w-72"
                                />

                        <div className="absolute -right-4 top-12 rounded-xl gradient-border bg-card px-4 py-3 text-sm shadow-xl">
                            <span className="text-purple-300">✦</span> JavaScript
                        </div>

                        <div className="absolute -bottom-3 left-0 rounded-xl gradient-border bg-card px-4 py-3 text-sm shadow-xl">
                            <span className="text-purple-300">✦</span> Programmer
                        </div>

                        <div className="absolute -left-5 top-1/2 rounded-xl gradient-border bg-card px-4 py-3 text-sm shadow-xl">
                            <span className="text-purple-300">✦</span> Creative
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="px-6 py-28">

            <div className="mx-auto max-w-6xl">

                <div className="reveal mb-14 text-center">
                    <p className="mb-3 text-sm font-bold tracking-widest text-purple-400">
                        GET TO KNOW ME
                    </p>
                    <h2 className="text-4xl font-extrabold md:text-5xl">
                        About <span className="gradient-text">Me</span>
                    </h2>
                </div>

                <div className="reveal grid items-center gap-12 md:grid-cols-2">

                    <div className="rounded-3xl gradient-border bg-card p-8 glow">
                        <div className="mb-6 text-5xl"></div>

                        <h3 className="neon-purple text-xl font-bold">
                            A Student with a Passion for Technology
                        </h3>

                        <p className="leading-8 text-gray-400">
                            My name is Gallo, Josh Andrian A. I am an IT student
                            at Holy Cross of Davao College. I am passionate
                            about technology and programming, and I enjoy
                            exploring different ways to improve my skills.
                        </p>

                        <p className="mt-5 leading-8 text-gray-400">
                            I consider myself patient and eager to learn.
                            I believe that every challenge is an opportunity
                            to gain knowledge and become better. My goal is
                            to become a successful person and build a future
                            where I can use my skills to make a difference.
                        </p>
                    </div>

                    <div className="space-y-5">

                        <div className="rounded-2xl gradient-border bg-card p-6">
                            <span className="text-3xl"></span>
                            <h3 className="neon-text text-xl font-bold">My Hobby</h3>
                            <p className="mt-2 text-sm leading-7 text-gray-400">
                                Playing guitar is one of my favorite hobbies.
                                It allows me to express myself and enjoy music.
                            </p>
                        </div>

                        <div className="rounded-2xl gradient-border bg-card p-6">
                            <span className="text-3xl"></span>
                            <h3 className="neon-purple text-xl font-bold">My Strengths</h3>
                            <p className="mt-2 text-sm leading-7 text-gray-400">
                                Patient, curious, and always willing to learn
                                new things and improve my abilities.
                            </p>
                        </div>

                        <div className="rounded-2xl gradient-border bg-card p-6">
                            <span className="text-3xl"></span>
                            <h3 className="neon-red text-xl font-bold">My Goal</h3>
                            <p className="mt-2 text-sm leading-7 text-gray-400">
                                To become a successful person and continue
                                growing both personally and professionally.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="bg-[#100b1c] px-6 py-28">

            <div className="mx-auto max-w-6xl">

                <div className="reveal mb-14 text-center">
                    <p className="mb-3 text-sm font-bold tracking-widest text-purple-400">
                        WHAT I WORK WITH
                    </p>
                    <h2 className="text-4xl font-extrabold md:text-5xl">
                        My <span className="gradient-text">Skills</span>
                    </h2>
                    <p className="neon-purple text-xl font-bold">
                        Technologies and programming languages I have studied.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-text text-xl font-bold">HTML</h3>
                        <p className="mt-2 text-xs text-gray-500">Web Structure</p>
                    </div>

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-purple text-xl font-bold">CSS</h3>
                        <p className="mt-2 text-xs text-gray-500">Web Styling</p>
                    </div>

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-red text-xl font-bold">JavaScript</h3>
                        <p className="mt-2 text-xs text-gray-500">Programming</p>
                    </div>

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-purple text-xl font-bold">Java</h3>
                        <p className="mt-2 text-xs text-gray-500">Programming</p>
                    </div>

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-text text-xl font-bold">C++</h3>
                        <p className="mt-2 text-xs text-gray-500">Programming</p>
                    </div>

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-purple text-xl font-bold">Tailwind CSS</h3>
                        <p className="mt-2 text-xs text-gray-500">CSS Framework</p>
                    </div>

                    <div className="skill-card reveal rounded-2xl gradient-border bg-card p-7 text-center">
                        <div className="mb-4 text-4xl"></div>
                        <h3 className="neon-red text-xl font-bold">MySQL</h3>
                        <p className="mt-2 text-xs text-gray-500">Database</p>
                    </div>

                </div>
            </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="px-6 py-28">

            <div className="mx-auto max-w-6xl">

                <div className="reveal mb-14 text-center">
                    <p className="mb-3 text-sm font-bold tracking-widest text-purple-400">
                        MY WORK
                    </p>
                    <h2 className="text-4xl font-extrabold md:text-5xl">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="mt-5 text-gray-400">
                        A look at what I have worked on as a student.
                    </p>
                </div>

                <div className="reveal mx-auto max-w-2xl overflow-hidden rounded-3xl gradient-border bg-card glow">

                    <div className="flex h-56 items-center justify-center bg-gradient-to-br from-purple-900 via-violet-800 to-[#160d2a]">
                        <div className="text-center">
                            <div className="text-7xl"></div>
                            <p className="mt-4 text-sm font-semibold tracking-widest text-purple-200">
                                JAVA PROJECT
                            </p>
                        </div>
                    </div>

                    <div className="p-8">

                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <h3 className="neon-text text-xl font-bold">
                                Allowance Budget System
                            </h3>
                            <span className="rounded-full bg-purple-500/15 px-4 py-1.5 text-xs text-purple-300">
                                Java
                            </span>
                        </div>

                        <p className="leading-8 text-gray-400">
                            A Java-based student project focused on allowance
                            budgeting and financial management. It was created
                            as an opportunity to apply programming concepts
                            and develop practical software skills.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300">Java</span>
                            <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300">Programming</span>
                            <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300">Budgeting</span>
                        </div>

                    </div>
                </div>

            </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="bg-[#100b1c] px-6 py-28">

            <div className="mx-auto max-w-6xl">

                <div className="reveal mb-14 text-center">
                    <p className="mb-3 text-sm font-bold tracking-widest text-purple-400">
                        MY BACKGROUND
                    </p>
                    <h2 className="text-4xl font-extrabold md:text-5xl">
                        Education & <span className="gradient-text">Certificate</span>
                    </h2>
                </div>

                <div className="mx-auto max-w-3xl space-y-8">

                    <div className="reveal relative border-l-2 border-purple-500/40 pl-8">

                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-purple-500 ring-4 ring-purple-500/20"></div>

                        <div className="rounded-2xl gradient-border bg-card p-7">
                            <span className="text-xs font-bold tracking-widest text-purple-400">
                                EDUCATION
                            </span>

                            <h3 className="neon-red text-xl font-bold">
                                Holy Cross of Davao College
                            </h3>

                            <p className="mt-2 text-gray-400">
                                Bachelor of Science in Information Technology
                            </p>

                            <p className="mt-3 text-sm text-gray-500">
                                IT Student
                            </p>
                        </div>
                    </div>

                    <div className="reveal relative border-l-2 border-purple-500/40 pl-8">

                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-purple-500 ring-4 ring-purple-500/20"></div>

                        <div className="rounded-2xl gradient-border bg-card p-7">
                            <span className="text-xs font-bold tracking-widest text-purple-400">
                                CERTIFICATION
                            </span>

                            <h3 className="neon-red text-xl font-bold">
                                Cisco JavaScript Essentials 1
                            </h3>

                            <p className="mt-2 leading-7 text-gray-400">
                                Certificate of completion in JavaScript
                                Essentials 1 from Cisco Networking Academy.
                            </p>

                            <div className="mt-6 overflow-hidden rounded-xl border border-purple-400/30 bg-white p-2">
                            <img
                                src="/Image/certifih.jpg"
                                alt="Cisco JavaScript Essentials 1 Certificate"
                                className="w-full rounded-lg object-contain"
                            />
                                </div>
                                <p className="mt-3 text-xs text-gray-500">
                                Cisco JavaScript Essentials 1 Certificate
                                </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="relative overflow-hidden px-6 py-28">

            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-700/20 blur-[120px]"></div>

            <div className="reveal relative mx-auto max-w-3xl text-center">

                <p className="mb-4 text-sm font-bold tracking-widest text-purple-400">
                    LET&apos;S CONNECT
                </p>

                <h2 className="text-4xl font-extrabold md:text-6xl">
                    Let&apos;s Build Something
                    <span className="gradient-text">Great.</span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
                    I am always open to learning, exploring new ideas,
                    and connecting with people who share an interest
                    in technology and programming.
                </p>

                <p className="mt-9 text-sm text-gray-500">
                    Contact information and social links coming soon.
                </p>

            </div>
        </section>

    </main>

    {/* FOOTER */}
    <footer className="border-t border-white/10 px-6 py-8">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row">

            <p className="font-bold gradient-text">
                AG.
            </p>

            <p className="text-sm text-gray-500">
                © <span id="year">{year}</span> Gallo, Josh Andrian A. All rights reserved.
            </p>

            <a href="#home" className="text-sm text-purple-400 transition hover:text-purple-300">
                Back to top ↑
            </a>

        </div>
    </footer>

    
        </>
    );
}
