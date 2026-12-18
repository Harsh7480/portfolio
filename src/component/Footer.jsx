import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from "lucide-react";

function Footer() {
    return (
        <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-950 py-10">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                        Harsh Jaiswal
                    </span>
                    <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">·</span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        jaiswalharsh351@gmail.com · +91 7480870953
                    </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    <Link href="/" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                        Home
                    </Link>
                    <Link href="/projects" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                        Projects
                    </Link>
                    <Link href="/contact" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                        Contact
                    </Link>
                    <a
                        href="/Harsh_Jaiswal.pdf"
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                        Resume
                    </a>
                </div>

                <div className="flex items-center gap-2">
                    <a
                        href="https://github.com/Harsh7480"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                        <Github className="w-4 h-4" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/harsh-jaiswal-294940202/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                        <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                        href="mailto:jaiswalharsh351@gmail.com"
                        aria-label="Email"
                        className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                        <Mail className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
