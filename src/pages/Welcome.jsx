import React from "react";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* الخلفية */}
      <img
        src="/images/1.png"
        alt="Welcome Screen"
        className="w-full h-full object-contain mx-auto"
      />

      {/* الزر الشفاف فوق الصورة */}
      <button
        onClick={() => navigate("/login")}
        className="absolute bottom-[9%] left-1/2 -translate-x-1/2 w-[220px] h-[60px] bg-transparent border-none cursor-pointer"
        title="Get Started"
      >
        {/* الزر مخفي تمامًا لكن قابل للضغط */}
      </button>
    </div>
  );
}
