import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <div
        className="relative bg-center bg-no-repeat flex items-center justify-center w-[420px] h-[700px]"
        style={{
          backgroundImage: "url('/images/3.png')",
          backgroundSize: "contain",
        }}
      >
        {/* حقل الاسم */}
        <input
          type="text"
          className="absolute bg-transparent border-none outline-none text-center placeholder-white/60 autofill:bg-transparent"
          style={{
            top: "258px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "237px",
            height: "44px",
            color: "black",
            WebkitBoxShadow: "0 0 0px 1000px transparent inset",
            boxShadow: "0 0 0px 1000px transparent inset",
            WebkitTextFillColor: "black",
          }}
          placeholder=" "
        />

        {/* حقل الباسورد */}
        <input
          type="password"
          className="absolute bg-transparent border-none outline-none text-center placeholder-white/60 autofill:bg-transparent"
          style={{
            top: "325px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "237px",
            height: "44px",
            color: "black",
            WebkitBoxShadow: "0 0 0px 1000px transparent inset",
            boxShadow: "0 0 0px 1000px transparent inset",
            WebkitTextFillColor: "black",
          }}
          placeholder=" "
        />

        {/* زر تسجيل الدخول */}
        <button
          onClick={() => navigate("/profile-setup")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "389px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "240px",
            height: "50px",
          }}
        ></button>

        {/* Forgot Password */}
        <button
          onClick={() => alert("ميزة استرجاع كلمة المرور هتضاف قريبًا ❤️")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "372px",
            left: "68%",
            width: "100px",
            height: "20px",
          }}
        ></button>

        {/* Sign Up */}
        <button
          onClick={() => navigate("/signup")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "460px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "200px",
            height: "25px",
          }}
        ></button>
      </div>
    </div>
  );
}
