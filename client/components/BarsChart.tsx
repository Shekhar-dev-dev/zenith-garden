import { CSSProperties } from "react";

export default function BarsChart({ values, labels, colorTop, colorBottom, barWidth = 42, delay = 120 }: {
  values: number[]; // heights in px or a scale you decide outside
  labels?: string[];
  colorTop?: string;
  colorBottom?: string;
  barWidth?: number;
  delay?: number;
}){
  const barStyle = (i: number, h: number): CSSProperties => ({
    width: barWidth,
    height: h,
    background: `linear-gradient(180deg, ${colorTop ?? '#ffffff'}, ${colorBottom ?? '#7e8697'})`,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    animation: `grow 900ms ease ${i*delay}ms both`,
  });
  return (
    <div style={{ display:'flex', alignItems:'flex-end', gap: 14 }}>
      <style>{`@keyframes grow{from{height:0}to{}}`}</style>
      {values.map((h, i)=>(
        <div key={i} style={{ textAlign:'center' }}>
          <div style={barStyle(i, h)} />
          {labels?.[i] && <div style={{ width: 80, color:'#cbd0d7', marginTop:6 }}>{labels[i]}</div>}
        </div>
      ))}
    </div>
  );
}
