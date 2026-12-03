import { useEffect, useState } from "react";

export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const update = () => setIsMobile(!desktop.matches);

    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}
