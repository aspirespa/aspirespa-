import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SplashScreen() {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFadeOut(true), 2000); // Start fade out
    const timer2 = setTimeout(() => navigate("/admin"), 2500); // Navigate after fade

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [navigate]);

  return (
    <div
      className={`h-screen w-screen bg-black flex flex-col items-center justify-center text-white transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <img
        src="/aspire-logo.png"
        alt="Logo"
        className="w-32 h-32 md:w-40 md:h-40 animate-bounce mb-4"
      />
      <p className="text-lg tracking-wider text-gray-400"></p>
    </div>
  );
}

export default SplashScreen;