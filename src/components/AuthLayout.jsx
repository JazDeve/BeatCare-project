import React from "react";
import bg from "../assets/background.png";
import AuthBranding from "./AuthBranding";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen relative text-white">
      {/* Background */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url(${bg})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10">
        {/* Logo only */}
        <AuthBranding variant="dark" showLogo={true} showFeatures={false} />

        {/* Content */}
        {children}

        {/* Features only */}
        <AuthBranding
          variant="dark"
          showLogo={false}
          showFeatures={true}
          className="mt-6"
        />
      </div>
    </div>
  );
}