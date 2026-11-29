import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { sections, sectionContent } from "./privacyData";
import Footer from "../Footer/Footer";

function Paragraph({ item }) {
  if (typeof item === "string") {
    return <p className="text-black font-normal leading-[19px] mb-4">{item}</p>;
  }

  if (item.parts) {
    return (
      <p className="text-black font-normal leading-[19px] mb-4">
        {item.parts.map((part, index) =>
          typeof part === "string" ? (
            <React.Fragment key={index}>{part}</React.Fragment>
          ) : (
            <a
              key={index}
              href={part.href}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-from-font"
            >
              {part.text}
            </a>
          )
        )}
      </p>
    );
  }

  if (item.heading) {
    return <p className="text-black font-medium text-base sm:text-lg leading-[19px] mb-4">{item.text}</p>;
  }

  if (item.bullets) {
    return (
      <ul className="list-disc pl-6 space-y-2 text-black font-normal mb-4">
        {item.bullets.map((bullet, index) => (
          <li key={index} className="leading-[19px]">
            {bullet}
          </li>
        ))}
      </ul>
    );
  }

  if (item.href) {
    const linkClassName = "text-black font-normal leading-[19px] underline decoration-from-font mb-4 inline-block";
    return item.href.startsWith("/") ? (
      <Link href={item.href} className={linkClassName}>
        {item.text}
      </Link>
    ) : (
      <a href={item.href} target="_blank" rel="noreferrer" className={linkClassName}>
        {item.text}
      </a>
    );
  }

  if (item.underline) {
    return (
      <p className="text-black font-normal leading-[19px] underline decoration-from-font mb-4">
        {item.text}
      </p>
    );
  }

  return null;
}

function SectionBody({ data }) {
  return (
    <>
      {data.paragraphs?.map((item, index) => (
        <Paragraph key={index} item={item} />
      ))}

      {data.bullets && (
        <ul className="list-disc pl-6 space-y-2 text-black font-normal mb-4">
          {data.bullets.map((item, index) => (
            <li key={index} className="leading-[19px]">
              {item}
            </li>
          ))}
        </ul>
      )}

      {data.dpoOfficers && (
        <div className="border border-[#b3b3b3] p-6 mb-4 grid grid-cols-1 sm:grid-cols-2 gap-x-[108px] gap-y-6">
          {data.dpoOfficers.map((officer) => (
            <div
              key={officer.email}
              className="flex flex-col justify-between gap-[25px]"
            >
              <h3 className="font-normal text-xl text-[#0061af] leading-[normal]">
                {officer.title}
              </h3>
              <a
                href={`mailto:${officer.email}`}
                className="text-black font-normal underline decoration-from-font"
              >
                {officer.email}
              </a>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(sections[0]);
  const sectionRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      let current = sections[0];

      for (const section of sections) {
        const el = sectionRefs.current[section];
        if (el && el.offsetTop <= scrollPosition) {
          current = section;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (section) => {
    const el = sectionRefs.current[section];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const summary = sectionContent.Summary;
  const bodySections = sections.filter((section) => section !== "Summary");

  return (
    <div className="relative w-full  bg-white">
      <div className=" flex flex-col md:ml-7 md:flex-row">
        {/* Sidebar Navigation - in-content quick nav, stretches full column height */}
        <div className="hidden md:block w-[269px] shrink-0 border-r border-[#b3b3b3]">
          <nav className="sticky top-20 py-10 px-6 space-y-1">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`w-full cursor-pointer text-left px-4 py-2.5 rounded-ui-sm text-sm font-medium transition-colors ${activeSection === section
                  ? "bg-[#0061AF] text-white"
                  : "text-black hover:bg-gray-100"
                  }`}
              >
                {section}
              </button>
            ))}
          </nav>
        </div>

        {/* Right column: Summary banner + main content */}
        <div className="flex-1 min-w-0">
          {/* Summary Banner */}
          <div
            ref={(el) => (sectionRefs.current["Summary"] = el)}
            className="bg-[#eaeaea] px-8 sm:px-[66px] py-[62px] lg:rounded-l-ui-lg"
          >
            <div className="flex flex-col gap-[42px] ">
              <h1 className="text-xl font-medium text-black">
                {summary.title}
              </h1>
              <div>
                {summary.paragraphs.map((item, index) => (
                  <Paragraph key={index} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="px-8 sm:px-[66px] py-[60px] space-y-[60px] ">
            {bodySections.map((section) => (
              <section
                key={section}
                ref={(el) => (sectionRefs.current[section] = el)}
              >
                <h2 className="text-xl font-medium text-black mb-[42px]">
                  {sectionContent[section].title}
                </h2>
                <SectionBody data={sectionContent[section]} />
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Version / Last Updated Bar */}
      <div className="bg-[#dadada] px-[59px] py-[38px]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-[7px] text-black">
          <p className="font-medium">Label Version: 2.1</p>
          <p className="font-normal">Last updated on: 10th November 2026</p>
        </div>
      </div>
    </div>
  );
}
