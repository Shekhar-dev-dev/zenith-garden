import { PropsWithChildren, useEffect, useRef, useState } from "react";

export default function Reveal({ children, delay = 0, y = 16 }: PropsWithChildren<{delay?: number; y?: number; }>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach((entry)=>{
        if (entry.isIntersecting){
          setVisible(true);
          io.disconnect();
        }
      })
    }, { threshold: 0.15});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
      transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
      willChange: 'transform, opacity'
    }}>
      {children}
    </div>
  )
}
