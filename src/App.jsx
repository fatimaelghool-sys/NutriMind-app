import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// 🧩 استيراد الصفحات
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProfileSetup from "./pages/ProfileSetup";
import Dashboard from "./pages/Dashboard";
import MealAnalyze from "./pages/MealAnalyze";
import MealLibrary from "./pages/MealLibrary";
import Settings from "./pages/Settings";
import Calories from "./pages/Calories"; // ⭐ الصفحة الجديدة

// ⭐ الصفحات الجديدة (خلفية بيضا)
import Breakfast from "./pages/Breakfast";
import Lunch from "./pages/Lunch";
import Dinner from "./pages/Dinner";
import Snack from "./pages/Snack";

function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>

          {/* صفحة الترحيب */}
          <Route
            path="/"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Welcome />
              </motion.div>
            }
          />

          {/* تسجيل الدخول */}
          <Route
            path="/login"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Login />
              </motion.div>
            }
          />

          {/* إنشاء حساب */}
          <Route
            path="/signup"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Signup />
              </motion.div>
            }
          />

          {/* إعداد الملف الشخصي */}
          <Route
            path="/profile-setup"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ProfileSetup />
              </motion.div>
            }
          />

          {/* الصفحة الرئيسية */}
          <Route
            path="/dashboard"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Dashboard />
              </motion.div>
            }
          />

          {/* تحليل وجبة */}
          <Route
            path="/meal-analyze"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <MealAnalyze />
              </motion.div>
            }
          />

          {/* مكتبة الوجبات */}
          <Route
            path="/meal-library"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <MealLibrary />
              </motion.div>
            }
          />

          {/* الإعدادات */}
          <Route
            path="/settings"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Settings />
              </motion.div>
            }
          />

          {/* ⭐ صفحة الكالوري */}
          <Route
            path="/calories"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Calories />
              </motion.div>
            }
          />

          {/* ⭐ الصفحات الجديدة */}
          <Route
            path="/breakfast"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Breakfast />
              </motion.div>
            }
          />

          <Route
            path="/lunch"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Lunch />
              </motion.div>
            }
          />

          <Route
            path="/dinner"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Dinner />
              </motion.div>
            }
          />

          <Route
            path="/snack"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Snack />
              </motion.div>
            }
          />

        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;
