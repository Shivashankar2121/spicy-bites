// Logo.jsx
import React from "react";
import { Flame } from "lucide-react";

const Logo = ({
  size = "md",
  showTagline = true,
  animated = true,
  className = "",
}) => {
  const sizes = {
    sm: {
      icon: 18,
      title: "text-lg",
      tagline: "text-[10px]",
      container: "gap-2",
    },
    md: {
      icon: 24,
      title: "text-2xl",
      tagline: "text-xs",
      container: "gap-3",
    },
    lg: {
      icon: 34,
      title: "text-4xl",
      tagline: "text-sm",
      container: "gap-4",
    },
  };

  const current = sizes[size] || sizes.md;

  return (
    <div
      className={`inline-flex items-center ${current.container} select-none ${className} ${
        animated ? "animate__animated animate__fadeIn" : ""
      }`}
    >
      {/* Logo Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 shadow-lg">
        <Flame
          size={current.icon}
          className="text-white"
          strokeWidth={2.5}
        />
      </div>

      {/* Brand */}
      <div className="flex flex-col">
        <h1
          className={`font-extrabold tracking-tight ${current.title} leading-none`}
        >
          <span className="text-red-600">Spicy</span>{" "}
          <span className="text-gray-900">Bites</span>
        </h1>

        {showTagline && (
          <p
            className={`text-gray-500 font-medium tracking-widest uppercase ${current.tagline}`}
          >
            Taste The Fire
          </p>
        )}
      </div>
    </div>
  );
};

export default Logo;