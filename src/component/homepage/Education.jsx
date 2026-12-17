"use client";

import React, { useState, useEffect } from "react";
import { GraduationCap, School, BookOpen } from "lucide-react";
import { DotPattern } from "../backgrounds/ShadcnBackgrounds";

const Education = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const educationData = [
    {
      degree: "Bachelor of Technology (B.Tech)",
      branch: "Computer Science & Engineering",
      college: "Babu Banarasi Das University (BBDU), Lucknow",
      icon: <GraduationCap className="w-4 h-4" />,
      date: "2021 – 2025",
      points: [
        "Completed B.Tech in Computer Science with strong fundamentals.",
        "Built major projects including Hospital OPD System (MERN).",
      ],
    },
    {
      degree: "Intermediate (Class 11th & 12th)",
      branch: "Science – PCM",
      college: "Jeevandeep Public School, Varanasi",
      icon: <School className="w-4 h-4" />,
      date: "2019 – 2021",
      points: [
        "Focused on Physics, Chemistry & Mathematics.",
        "Built strong analytical & problem-solving skills.",
      ],
    },
    {
      degree: "High School (Class 9th & 10th)",
      branch: "General",
      college: "Harmony International School, Bihar",
      icon: <BookOpen className="w-4 h-4" />,
      date: "2017 – 2019",
      points: [
        "Completed high school with distinction.",
        "Actively participated in technical activities.",
      ],
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === educationData.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [educationData.length]);

  return (
    <section className="relative overflow-hidden py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <DotPattern />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-full">
            Education
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Academic Background
          </h2>
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {educationData.map((edu, index) => (
              <div key={index} className="w-full flex-shrink-0 px-1">
                <Card edu={edu} />
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {educationData.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show education slide ${index + 1}`}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-6 bg-zinc-900 dark:bg-white"
                    : "w-2 bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-5">
          {educationData.map((edu, index) => (
            <Card key={index} edu={edu} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Card = ({ edu }) => {
  return (
    <div className="h-full rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-6 flex flex-col hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-900 dark:text-white flex-shrink-0">
          {edu.icon}
        </div>
        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-1 rounded-lg border border-zinc-200/60 dark:border-zinc-800">
          {edu.date}
        </span>
      </div>

      <h3 className="text-base font-semibold text-zinc-950 dark:text-white leading-snug">
        {edu.degree}
      </h3>
      <p className="mt-1 text-xs font-mono text-indigo-600 dark:text-cyan-400">
        {edu.branch}
      </p>
      <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-4">
        {edu.college}
      </p>

      <div className="mt-auto pt-4 border-t border-zinc-200/70 dark:border-zinc-800 space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
        {edu.points.map((point, i) => (
          <p key={i}>• {point}</p>
        ))}
      </div>
    </div>
  );
};

export default Education;
