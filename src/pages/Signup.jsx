import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "❌ من فضلك أدخل الاسم";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) newErrors.email = "❌ الإيميل مطلوب";
    else if (!emailRegex.test(email))
      newErrors.email = "❌ صيغة الإيميل غير صحيحة";

    if (!password.trim()) newErrors.password = "❌ كلمة المرور مطلوبة";
    else if (password.length < 6)
      newErrors.password = "❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل";

    if (!dob.trim()) newErrors.dob = "❌ أدخل تاريخ الميلاد";
    else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dob))
      newErrors.dob = "❌ الصيغة يجب أن تكون DD/MM/YYYY";
    else {
      const [day, month, year] = dob.split("/").map(Number);
      const date = new Date(year, month - 1, day);
      const valid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;
      if (!valid) newErrors.dob = "❌ من فضلك أدخل تاريخ ميلاد صحيح";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDateChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length >= 3 && value.length <= 4)
      value = value.slice(0, 2) + "/" + value.slice(2);
    else if (value.length > 4 && value.length <= 8)
      value = value.slice(0, 2) + "/" + value.slice(2, 4) + "/" + value.slice(4);

    setDob(value.slice(0, 10));
    setErrors(prev => ({ ...prev, dob: "" }));
  };

  const handleSignup = () => {
    if (validate()) {
      navigate("/profile-setup");
    }
  };

  return (
    <div
      className="relative w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/2.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute" style={{ width: 360, height: 680 }}>
        {/* الاسم */}
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors(prev => ({ ...prev, name: "" }));
          }}
          placeholder="Name"
          className="absolute bg-transparent border-none text-gray-800 text-center focus:outline-none"
          style={{
            top: "249px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "219px",
            height: "35px",
          }}
        />
        {errors.name && (
          <p
            className="absolute text-red-600 text-[10px] text-center"
            style={{
              top: "278px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "260px",
            }}
          >
            {errors.name}
          </p>
        )}

        {/* الإيميل */}
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors(prev => ({ ...prev, email: "" }));
          }}
          placeholder="Email"
          className="absolute bg-transparent border-none text-gray-800 text-center focus:outline-none"
          style={{
            top: "314px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "219px",
            height: "35px",
          }}
        />
        {errors.email && (
          <p
            className="absolute text-red-600 text-[10px] text-center"
            style={{
              top: "343px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "260px",
            }}
          >
            {errors.email}
          </p>
        )}

        {/* الباسورد */}
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors(prev => ({ ...prev, password: "" }));
          }}
          placeholder="Password"
          className="absolute bg-transparent border-none text-gray-800 text-center focus:outline-none"
          style={{
            top: "377px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "219px",
            height: "35px",
          }}
        />
        {errors.password && (
          <p
            className="absolute text-red-600 text-[10px] text-center"
            style={{
              top: "408px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "260px",
            }}
          >
            {errors.password}
          </p>
        )}

        {/* تاريخ الميلاد */}
        <input
          type="text"
          value={dob}
          onChange={handleDateChange}
          placeholder="Date of Birth (DD/MM/YYYY)"
          className="absolute bg-transparent border-none text-gray-800 text-center focus:outline-none"
          style={{
            top: "441px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "219px",
            height: "35px",
          }}
          maxLength={10}
        />
        {errors.dob && (
          <p
            className="absolute text-red-600 text-[10px] text-center"
            style={{
              top: "473px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "260px",
            }}
          >
            {errors.dob}
          </p>
        )}

        {/* زر التسجيل */}
        <button
          onClick={handleSignup}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "500px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "260px",
            height: "45px",
          }}
        ></button>
      </div>
    </div>
  );
}
