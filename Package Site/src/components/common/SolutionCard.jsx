import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function SolutionCard({ title, description, link }) {
  const [isHovered, setIsHovered] = useState(false);

  // Split description into lines (approximately 40-45 characters per line)
  const splitIntoLines = (text) => {
    const words = text.split(" ");
    const lines = [];
    let currentLine = "";
    const maxChars = 42; // Approximate characters per line

    words.forEach((word, index) => {
      const testLine = currentLine + (currentLine ? " " : "") + word;

      if (testLine.length > maxChars && currentLine.length > 0) {
        lines.push(currentLine.trim());
        currentLine = word;
      } else {
        currentLine = testLine;
      }

      // If it's the last word, add it
      if (index === words.length - 1 && currentLine.trim()) {
        lines.push(currentLine.trim());
      }
    });

    return lines.filter((line) => line.length > 0);
  };

  const lines = splitIntoLines(description);

  return (
    <div
      className="s-solution group relative p-4 rounded-lg transition-all duration-300 overflow-hidden flex flex-col"
      style={{
        width: "300px",
        height: "300px",
        backgroundColor: isHovered ? "rgba(234, 231, 223, 1)" : "rgba(234, 231, 223, 0.2)",
        backdropFilter: isHovered ? "blur(0px)" : "blur(24px)",
        transition: "background-color 0.3s ease, backdrop-filter 0.3s ease, border 0.3s ease",
        justifyContent: isHovered ? "flex-start" : "center",
        alignItems: isHovered ? "flex-start" : "center",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Default: Large centered title */}
      <h3
        className="s-solution-title-default absolute inset-0 flex items-center justify-center transition-all duration-300"
        style={{
          opacity: isHovered ? 0 : 1,
          pointerEvents: "none",
        }}
      >
        <span className="s-solution-title-text text-2xl font-semibold text-gray-900">
          {title}
        </span>
      </h3>

      {/* Hover: Small title at top */}
      <span
        className="s-solution-title-extra desktop-only hidden lg:block mb-1 w-full transition-all duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          filter: isHovered ? "blur(0px)" : "blur(24px)",
          transitionDelay: isHovered ? "0s" : "0s",
        }}
      >
        <span className="s-solution-title-text text-sm">{title}</span>
      </span>

      {/* Hover: Description */}
      <p
        className="s-solution-text desktop-only split-lines hidden lg:block flex-grow mt-2 text-xs leading-tight w-full transition-all duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          filter: isHovered ? "blur(0px)" : "blur(24px)",
          transitionDelay: isHovered ? "0.15s" : "0s",
        }}
      >
        <span
          className="line"
          style={{
            display: "block",
            textAlign: "start",
            position: "relative",
          }}
        >
          <span
            className="line-inner"
            style={{
              display: "block",
              textAlign: "start",
              position: "relative",
            }}
          >
            {description}
          </span>
        </span>
      </p>

      <span
        className="border absolute bottom-12 left-4 right-4 h-px bg-gray-300 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          transitionDelay: isHovered ? "0.3s" : "0s",
        }}
      ></span>

      <Link
        to={link}
        className="s-solution-link mt-auto pt-2 flex items-center gap-1 text-gray-900 hover:opacity-80 transition-all duration-300 text-xs"
        style={{
          opacity: isHovered ? 1 : 0,
          transitionDelay: isHovered ? "0.45s" : "0s",
          pointerEvents: isHovered ? "auto" : "none",
        }}
        aria-label={`Explore ${title}`}
      >
        <span className="s-solution-link-text">
          <span className="s-solution-link-text-inner">Tell me more</span>
        </span>

        <span className="arrow-wrapper flex">
          <div className="arrows flex">
            <div className="arrow">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.6923 17.6155L12.9845 16.8963L17.073 12.8078H5V11.8078H17.073L12.9845 7.71925L13.6923 7L19 12.3078L13.6923 17.6155Z"
                  fill="#1D1D1B"
                ></path>
              </svg>
            </div>
          </div>
        </span>
      </Link>
    </div>
  );
}
