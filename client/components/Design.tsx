import { CSSProperties, PropsWithChildren, useMemo } from "react";
import { useNavigate } from "react-router-dom";

export const gradientTextStyle: CSSProperties = {
  backgroundImage: "linear-gradient(130deg,#fafafa,#acb3bd)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

export function GradientText({ as: As = "span", children, style, ...rest }: PropsWithChildren<{ as?: any; style?: CSSProperties }>) {
  return (
    <As style={{ ...gradientTextStyle, ...style }} {...rest}>
      {children}
    </As>
  );
}

export function CTAButton({ children = "Start Hiring →", to = "/pricing", style, ...rest }: PropsWithChildren<{ to?: string; style?: CSSProperties }>) {
  const navigate = useNavigate();
  const base: CSSProperties = useMemo(() => ({
    background: "#0d0d0d",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: "14px 22px",
    borderRadius: 999,
    cursor: "pointer",
    transition: "background-color 220ms ease, box-shadow 220ms ease",
  }), []);

  return (
    <button
      onClick={() => navigate(to)}
      onMouseEnter={(e) => {
        const btn = e.currentTarget;
        btn.style.background = "#070b2b"; // Change background on hover
        const a = btn.querySelector(".arrow") as HTMLElement | null;
        if (a) a.style.transform = "translateX(6px)";
      }}
      onMouseLeave={(e) => {
        const btn = e.currentTarget;
        btn.style.background = "#0d0d0d"; // Revert background on mouse leave
        const a = btn.querySelector(".arrow") as HTMLElement | null;
        if (a) a.style.transform = "translateX(0)";
      }}
      style={{ ...base, ...style }}
      {...rest}
    >
      <span>{children}</span>
      <span className="arrow" style={{ display: "inline-block", transition: "transform 220ms ease", marginLeft: 6 }}>→</span>
    </button>
  );
}


export function Card({ children, style, ...rest }: PropsWithChildren<{ style?: CSSProperties }>) {
  return (
    <div style={{
      background: "#060e17",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: 16,
      boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
      ...style,
    }} {...rest}>
      {children}
    </div>
  );
}

export function Section({ children, style, ...rest }: PropsWithChildren<{ style?: CSSProperties }>) {
  return (
    <section style={{ position: "relative", padding: "70px 20px", ...style }} {...rest}>
      {children}
    </section>
  );
}

export function Glow({
  width = 900,   // 👈 
  height = 500, // 👈
  color = "#070754ff",
  opacity = 0.8,
  style,
  ...rest
}: {
  width?: number;
  height?: number;
  color?: string;
  opacity?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        width,
        height,
        background: color,
        filter: "blur(160px)",
        opacity,
        borderRadius: "50% / 35%", // 👈 elliptical shape
        pointerEvents: "none",
        zIndex: -1,
        ...style,
      }}
      {...rest}
    />
  );
}

