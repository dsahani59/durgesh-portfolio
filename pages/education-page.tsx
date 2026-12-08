"use client";
import { college, dbatu } from "@/assets/image";
import { GraduationCap } from "lucide-react";
import Image from "next/image";

const EducationPage = () => {
  const educationDetails = [
    {
      image: dbatu,
      degree: "Bachelor of Technology in Information Technology (B.Tech IT)",
      institution:
        "Dr. Babasaheb Ambedkar Technological University, Lonere, Maharashtra",
      url: "https://dbatu.ac.in/",
      Passout: "2024",
      description:
        "Completed a Bachelor of Technology in Information Technology, building a foundation in software engineering, data structures, web technologies, and database management. The program strengthened my understanding of computing concepts and their application. Through projects and coursework, I developed analytical problem-solving skills and prepared to apply technology to software development challenges.",
    },
    {
      image: college,
      degree: "Higher Secondary Certificate (HSC)",
      institution:
        "Jnan Vikas Mandal Mehta College, Airoli, Mumbai, Maharashtra",
      url: "https://www.jnanvikasmandal.com/",
      Passout: "2018",
      description:
        "Completed Higher Secondary Certificate in the Science stream, studying Physics, Mathematics, and Computer Science. This education strengthened quantitative reasoning, logical thinking, and ability to approach technical problems methodically. It provided a foundation for pursuing Information Technology at university and helped develop the curiosity and discipline needed for learning in computing.",
    },
    {
      image: "",
      degree: "Secondary School Certificate (SSC)",
      institution: "DnyanGanga Secondary School, Kalwa, Thane, Maharashtra",
      Passout: "2016",
      description:
        "Completed secondary education with a foundation across Mathematics and General Sciences. Developed core study habits, curiosity, and an interest in analytical problem-solving. This stage helped build the academic discipline and fundamental knowledge that supported later studies in science and information technology, while encouraging consistent learning and preparation for higher education.",
    },
  ];

  return (
    <div className="mt-4 flex w-full flex-col justify-start space-y-2 px-2 py-0">
      {/* Section Header */}
      <div className="flex items-center justify-center gap-2">
        <GraduationCap className="h-7 w-7 shrink-0 text-primary sm:h-10 sm:w-10 md:h-12 md:w-12" />
        <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">Education</h2>
      </div>

      <div className="grid w-full grid-cols-1 gap-2 lg:grid-cols-2">
        {educationDetails.map((edu) => (
          <div
            key={edu.institution}
            className="flex flex-row gap-2 rounded-lg border border-gray-100 border-l-4 border-l-primary bg-gray-50 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-gray-700/50 dark:bg-gray-800/50 sm:gap-4 sm:rounded-2xl sm:p-3 lg:gap-4 lg:p-3"
          >
            {/* LEFT COLUMN: Image or Icon */}
            <div className="flex shrink-0 justify-center sm:justify-start">
              {edu.image ? (
                <Image
                  src={edu.image}
                  alt={edu.institution}
                  width={128}
                  height={128}
                  unoptimized
                  className="h-18 w-18 rounded-full border-2 border-primary/20 bg-white object-cover p-0.5 dark:bg-gray-900 md:h-32 md:w-32"
                />
              ) : (
                <div className="flex h-18 w-18 items-center justify-center rounded-full border-2 border-primary/20 bg-gray-200 dark:bg-gray-700 md:h-32 md:w-32">
                  <GraduationCap className="h-12 w-12 shrink-0 text-primary md:h-14 md:w-14" />
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Content */}
            <div className="flex min-w-0 w-full flex-col gap-1">
              <div className="flex flex-col items-start justify-between gap-2">
                <h3 className="text-md font-bold leading-tight text-primary md:text-xl">
                  {edu.degree}
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                  {edu.Passout}
                </span>
              </div>

              <h4 className="text-sm font-semibold leading-tight text-gray-800 dark:text-gray-200 sm:text-sm md:text-base">
                {edu.url ? (
                  <a
                    href={edu.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:underline"
                  >
                    {edu.institution}
                  </a>
                ) : (
                  edu.institution
                )}
              </h4>

              <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:text-sm hidden md:block">
                {edu.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationPage;