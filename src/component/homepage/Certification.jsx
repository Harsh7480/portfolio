"use client";

import React, { useState, useEffect } from "react";
import { Award } from "lucide-react";

const Certifications = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const certifications = [
    {
      title: "Fullstack Developer",
      issuer: "Promosys Technologies Pvt. Ltd.",
      logo: "/images/promosys.png",
      date: "Jan 2022 – Jul 2022",
      points: [
        "Completed Full Stack Web Development in PHP training from Promosys Academy.",
        "Gained hands-on experience through practical projects and real-world applications.",
      ],
    },
    {
      title: "Power BI Certification",
      issuer: "ICT Academy",
      logo: "/images/ict.jpg",
      date: "Jun 2024 – Jul 2024",
      points: [
        "Completed Soft Skills and Data Analytics in Power BI training program organized by ICT Academy.",
        "Enhanced analytical abilities and strengthened professional communication skills.",
      ],
    },
    {
      title: "MERN Stack Developer Certification",
      issuer: "IKIGAI School of AI",
      logo: "/images/ikigai.jpeg",
      date: "Jul 2023 – Aug 2023",
      points: [
        "Completed an 80-hour MERN Stack training program.",
        "Gained hands-on experience in frontend and backend development.",
      ],
    },
    {
      title: "C Programming",
      issuer: "Udemy",
      logo: "/images/udemy.png",
      date: "Jan 2020 – Mar 2020",
      points: [
        "Completed JavaScript Algorithms and Data Structures Certification.",
        "Built interactive web projects.",
      ],
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === certifications.length - 1 ? 0 : prev + 1
      );
    }, 3500);
    return () => clearInterval(interval);
  }, [certifications.length]);

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-full">
            Credentials
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Certifications
          </h2>
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {certifications.map((cert, index) => (
              <div key={index} className="w-full flex-shrink-0 px-1">
                <CertificationCard cert={cert} />
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {certifications.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show certification slide ${index + 1}`}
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

        {/* Desktop 2x2 Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((cert, index) => (
            <CertificationCard key={index} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CertificationCard = ({ cert }) => {
  return (
    <div className="rounded-2xl p-6 bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center flex-shrink-0">
              <img
                src={cert.logo}
                alt={cert.issuer}
                className="w-7 h-7 object-contain"
              />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                {cert.issuer}
              </p>
            </div>
          </div>

          <Award className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-1" />
        </div>

        <div className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm space-y-1.5 leading-relaxed mb-4">
          {cert.points.map((point, i) => (
            <p key={i}>• {point}</p>
          ))}
        </div>
      </div>

      <div>
        <span className="inline-block px-2.5 py-1 text-xs font-mono rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-800">
          {cert.date}
        </span>
      </div>
    </div>
  );
};

export default Certifications;
