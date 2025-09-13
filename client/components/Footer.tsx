import { Link } from "react-router-dom";

export default function Footer(){
  const gradientText: React.CSSProperties = {
    backgroundImage: "linear-gradient(90deg,#d6dae3,#8b92a0)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };
  return (
    <footer aria-label="Footer" style={{background:'#000', padding:'60px 20px 60px 20px', borderTop:'1px solid rgba(255,255,255,0.06)'}}>
      <style>{`
        .f-col{flex:1; min-width: 240px}
        .f-link{color:#cbd0d7; text-decoration:none; display:block; margin:8px 0; transition: color 200ms ease}
        .f-link:hover{color:#414563}
        .social{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:9999px;background:#0d0d0d;border:1px solid rgba(255,255,255,0.08);color:#cbd0d7;transition:transform 200ms ease}
        .social:hover{transform:scale(1.06)}
        .highlight{background:#060e17;border:1px solid rgba(255,255,255,0.06);border-radius:16px;padding:18px}
        .slideup{opacity:0;transform:translateY(20px);animation:show 600ms ease 120ms forwards}
        @keyframes show{to{opacity:1;transform:translateY(0)}}
      `}</style>
      <div className="slideup" style={{maxWidth:1200, margin:'0 auto', display:'flex', gap:32, flexWrap:'wrap'}}>
        <div className="f-col">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <div style={{width:28,height:28,borderRadius:8,background:'#5665f1',boxShadow:'0 0 30px rgba(86,101,241,0.8)'}} />
            <span style={{...gradientText, fontWeight:800, fontSize:20}}>Landed</span>
          </div>
          <p style={{color:'#cbd0d7', marginTop:14}}>© 2024 Talent Landed, LLC.</p>
          <Link to="/terms" className="f-link">Terms of Service</Link>
        </div>
        <div className="f-col" style={{display:'flex', gap:40, flexWrap:'wrap'}}>
          <div>
            <h4 style={{...gradientText, fontSize:14, fontWeight:800, letterSpacing:1, marginBottom:8}}>Company</h4>
            <Link to="/our-roles" className="f-link">Our Roles</Link>
            <Link to="/why-landed" className="f-link">Why Landed</Link>
            <Link to="/how-we-vet" className="f-link">How We Vet</Link>
            <Link to="/pricing" className="f-link">Pricing</Link>
          </div>
          <div>
            <h4 style={{...gradientText, fontSize:14, fontWeight:800, letterSpacing:1, marginBottom:8}}>Roles</h4>
            {["Video Editor","Digital Marketing Specialists","Social Media Managers","Content SEO Specialists","Technical SEO Specialists","Paid Ads Marketers","Marketing Project Manager","Motion Graphics Designers"].map((t)=> (
              <a key={t} href="#" className="f-link" aria-label={t}>{t}</a>
            ))}
          </div>
        </div>
        <div className="f-col">
          <div className="highlight">
            <p style={{color:'#cbd0d7', margin:0}}>We’re always on the lookout for great talent.</p>
            <Link to="/open-roles" className="f-link" style={{display:'inline-block', marginTop:10, padding:'10px 14px', borderRadius:999, border:'1px solid rgba(255,255,255,0.12)'}}>Open Roles →</Link>
          </div>
          <div style={{display:'flex', gap:12, marginTop:16}}>
            <a aria-label="X/Twitter" className="social" href="https://x.com/Krishna___sahu" target="_blank" rel="noreferrer">𝕏</a>
            <a aria-label="LinkedIn" className="social" href="https://www.linkedin.com/in/krishna-sahu-4b0344325" target="_blank" rel="noreferrer">in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
