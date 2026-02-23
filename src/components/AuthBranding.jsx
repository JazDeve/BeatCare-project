import React from "react";

export default function AuthBranding({
  showLogo = true,
  showFeatures = true,
  variant = "dark", // "dark" | "light"
  className = "",
}) {
  const isDark = variant === "dark";

  const beatClass = isDark ? "text-white drop-shadow" : "text-gray-900";
  const careClass = isDark ? "text-sky-400 drop-shadow" : "text-sky-600";
  const crownClass = isDark ? "text-white" : "text-gray-900";
  const pulseClass = isDark ? "text-sky-400" : "text-sky-600";
  const featureText = isDark ? "text-white/85" : "text-gray-700";

  return (
    <div className={className}>
      {/* Logo */}
      {showLogo ? (
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-3 select-none">
            {/* Icon */}
            <div className="relative">
              <div className={`text-2xl leading-none ${crownClass}`}>👑</div>

              {/* heartbeat line */}
              <div
                className={`absolute -right-9 top-[55%] h-[2px] w-10 ${
                  isDark ? "bg-sky-400/90" : "bg-sky-600/80"
                }`}
              />
              <div
                className={`absolute -right-9 top-[55%] translate-y-[-50%] ${pulseClass} text-sm`}
              >
                <span className="tracking-tight">/\/\</span>
              </div>
            </div>

            {/* Text */}
            <div className="text-4xl font-extrabold tracking-wide">
              <span className={beatClass}>Beat</span>
              <span className={careClass}>Care</span>
            </div>
          </div>
        </div>
      ) : null}

      {/* Features */}
      {showFeatures ? <AuthFeatures textClass={featureText} /> : null}
    </div>
  );
}

function AuthFeatures({ textClass }) {
  const items = [
    { icon: "✂️", title: "Expert Grooming" },
    { icon: "🗓️", title: "Easy Booking" },
    { icon: "⭐", title: "Top Quality Care" },
  ];

  return (
    <div className="w-full max-w-4xl mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center mx-auto">
      {items.map((it) => (
        <div key={it.title} className={`flex flex-col items-center gap-2 ${textClass}`}>
          <div className="text-4xl">{it.icon}</div>
          <div className="text-sm font-semibold">{it.title}</div>
        </div>
      ))}
    </div>
  );
}