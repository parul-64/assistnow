// ==========================================
// Scroll To Top Button
// Appears after scrolling.
// ==========================================

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handle = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="fixed bottom-28 right-6 z-[99]
      w-14 h-14 rounded-full bg-white
      shadow-xl hover:scale-110 transition
      flex items-center justify-center"
    >
      <ArrowUp />
    </button>
  );
}

export default ScrollTop;