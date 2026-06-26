import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () =>
      window.removeEventListener(
        "mousemove",
        moveCursor
      );
  }, []);

  return (
    <div
      className="
      hidden md:block
      fixed
      top-0
      left-0
      w-6
      h-6
      rounded-full
      border
      border-[var(--main-color)]
      pointer-events-none
      z-[9999]
      shadow-[0_0_15px_var(--main-color)]
      transition-transform
      duration-75
      "
      style={{
        transform: `translate(${position.x - 12}px, ${position.y - 12}px)`,
      }}
    />
  );
};

export default CustomCursor;