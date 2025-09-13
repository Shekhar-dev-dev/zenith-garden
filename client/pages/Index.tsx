import { useEffect } from "react";
import LogoMarquee from "@/components/LogoMarquee";
import Reveal from "@/components/Reveal";
import { CTAButton, Card, GradientText, Glow } from "@/components/Design";
import BarsChart from "@/components/BarsChart";
import InfiniteScrollingCards from "@/components/ui/InfiniteCardScroll";
import Navbar from "@/components/Navbar";


export default function Index() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <main style={{ color: '#cbd0d7', overflowX: 'hidden' }}>
      <Navbar />
      <style>{`
        .grid2{display:grid; grid-template-columns: 1.2fr 1fr; gap: 36px}
        @media (max-width: 980px){.grid2{grid-template-columns:1fr}}
        .avatar{width:34px;height:34px;border-radius:9999px;background:#111;border:1px solid rgba(255,255,255,0.12);box-shadow:0 8px 24px rgba(0,0,0,0.35);transition: transform 220ms ease}
        .avatar:hover{transform:scale(1.06)}
        .chip{display:inline-flex; align-items:center; gap:6px; padding:6px 10px; background:#060e17; color:#cbd0d7; border:1px solid rgba(255,255,255,0.06); border-radius:999px}
        .fade-card{opacity:0;transform:translateY(12px);animation:show 700ms ease forwards}
        @keyframes show{to{opacity:1;transform:translateY(0)}}
        * {box-sizing: border-box;}
      `}</style>

      {/* Hero Section */}
<section
  style={{
    overflow: "hidden",
    marginTop: "100px",
  }}
>
  <Glow
    width={1200}
    height={300}
    color="#070d5dff"
    opacity={2}
    style={{ top: "-20%", left: "-20%" }}
  />

  <div
    style={{
      maxWidth: 1200,
      margin: "0 auto",
      padding: "80px 20px 40px 20px",
    }}
  >
    <div className="grid2">
      {/* Left: headline with fade-up effect */}
      <div className="fade-up">
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <div className="avatar" />
          <div className="avatar" />
          <div className="avatar" />
        </div>
        <GradientText
          as="h1"
          style={{
            fontSize: 48,
            lineHeight: 1.06,
            fontWeight: 900,
            margin: "6px 0",
            padding:"5px"
          }}
        >
          Recruit the top 1% of Web3 talents - simple, fast, and fully managed
          for you.
        </GradientText>
        <p style={{ color: "#5b6a85", fontSize: 18, marginTop: 20 }}>
          Your all-in-one Web3 content powerhouse: Token Talent Labs delivers
          fully managed creative teams that plug right into your brand, fluent
          in crypto culture and conversion metrics
        </p>
        <div style={{ marginTop: 22 }}>
          <CTAButton>Start Hiring</CTAButton>
        </div>
      </div>

      {/* Right: grid visuals */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20, // 👈 spacing between cards
          alignItems: "stretch", // 👈 all cards equal height alignment
        }}
      >
        <div className="fade-card" style={{ display: "flex" }}>
          <Card
            style={{
              flex: 1,
              height: 220,
              backgroundImage:
                "url(https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-label="Man with laptop"
          />
        </div>
        <div className="fade-card" style={{ display: "flex" }}>
          <Card
            style={{
              flex: 1,
              padding: 16,
              display: "flex",
              alignItems: "center",
            }}
          >
            <p style={{ margin: 0, color: "#fff" }}>
              &quot;Hey! We're ready to place Simon for your Video Editor
              Role!&quot;
            </p>
          </Card>
        </div>
        <div className="fade-card" style={{ display: "flex" }}>
          <Card
            style={{
              flex: 1,
              height: 220,
              backgroundImage:
                "url(https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=800&auto=format&fit=crop)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-label="Woman with laptop"
          />
        </div>
        <div className="fade-card" style={{ display: "flex" }}>
          <Card style={{ flex: 1, padding: 16 }}>
            <p style={{ color: "#cbd0d7", margin: "0 0 8px 0" }}>
              Scale your team, scale your business.
            </p>
            <BarsChart values={[60, 70, 80, 90]} />
          </Card>
        </div>
      </div>
    </div>
  </div>

  {/* Animation styles */}
  <style>{`
    .fade-up {
      opacity: 0;
      transform: translateY(30px);
      animation: fadeInUp 0.8s ease forwards;
    }

    @keyframes fadeInUp {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `}</style>
 
</section>





      {/* 2nd container: Roles cards carousel */}
      <section style={{ position: 'relative', padding: '50px 20px' }}>
        <Reveal>
          <GradientText
            as="h2"
            style={{
              fontSize: 'clamp(20px, 5vw, 40px)',
              fontWeight: 900,
              textAlign: 'left',
              maxWidth: '60%',
              margin: '10px auto 50px 15px',
              paddingLeft: '9%',
            }}
          >
            Fully managed creative teams helping Web3 creators & brands unlock exponential growth and maximize ROI.
          </GradientText>
        </Reveal>

        <div>
          <InfiniteScrollingCards />
        </div>
      </section>

      {/* 3rd container: Stats + logos */}
      <section style={{ position: 'relative', padding: '60px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 26 }}>
          <div>
            <Reveal>
              <GradientText as="h3" style={{ fontSize: 30, fontWeight: 900, marginTop: 0 }}>Landed gives you every hiring advantage.</GradientText>
            </Reveal>
            <Reveal delay={80}><p style={{ color: '#414563' }}>Hire within days. Save 60-70% on salaries. Expertly trained.</p></Reveal>
            <Reveal delay={140}>
              <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {["4% Replacement rate", "70% Average savings", "21d Avg time", "Top-tier talent"].map((t, i) => (
                  <Card key={i} style={{ padding: 18, transition: 'transform 200ms ease, box-shadow 200ms ease' }}>
                    <strong style={{ color: '#fff' }}>{t}</strong>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
          <div>
            <LogoMarquee direction="right" speed={18} />
          </div>
        </div>
      </section>

      {/* 4th container: Funnel chart + CTA */}
      <section style={{ position: 'relative', padding: '70px 20px' }}>
        <Glow style={{ right: '-10%', top: '-10%' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 26 }}>
          <div>
            <Reveal>
              <GradientText as="h3" style={{ fontSize: 30, fontWeight: 900, marginTop: 0 }}>Landed hires the top 0.5% of Philippine based marketing talent.</GradientText>
            </Reveal>
            <Reveal delay={100}><div style={{ margin: '12px 0' }}><CTAButton to="/how-we-vet">How We Vet</CTAButton></div></Reveal>
            <Reveal delay={160}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 16 }}>
                {[
                  { l: 'Initial Screening', p: 60 },
                  { l: 'Soft Skills & English', p: 35 },
                  { l: 'Technical Interviews', p: 15 },
                  { l: 'Real-world Projects', p: 6 },
                  { l: 'Final Interviews', p: 2 },
                  { l: 'Bootcamp', p: 0.5 },
                ].map((b, i) => (
                  <div key={b.l} style={{ textAlign: 'center' }}>
                    <div style={{ width: 42, height: b.p * 2, background: i === 5 ? 'linear-gradient(180deg,#5665f1,#2430a3)' : 'linear-gradient(180deg,#ffffff,#7e8697)', borderTopLeftRadius: 10, borderTopRightRadius: 10, animation: `grow 900ms ease ${i * 120}ms both` }} />
                    <div style={{ color: '#fff', fontWeight: 800, marginTop: 6 }}>{b.p}%</div>
                    <div style={{ width: 80, color: '#cbd0d7' }}>{b.l}</div>
                  </div>
                ))}
                <style>{`@keyframes grow{from{height:0}to{}}`}</style>
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <Card style={{ height: 260, backgroundImage: 'url(https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            </Reveal>
            <Reveal delay={120}>
              <Card style={{ marginTop: 12, padding: 16 }}>
                <div style={{ color: '#fff', fontWeight: 900, fontSize: 22 }}>12+ Hours</div>
                <div style={{ color: '#414563' }}>Avg. time a candidate spends interviewing with Landed</div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5th container: How it works steps */}
      <section style={{ position: 'relative', padding: '70px 20px' }}>
        <Glow style={{ left: '-10%', top: '-10%' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal><GradientText as="h3" style={{ fontSize: 30, fontWeight: 900, marginTop: 0 }}>How it works</GradientText></Reveal>
          <Reveal delay={100}><p style={{ color: '#414563', marginTop: 6 }}>Scale your marketing team, scale your business.</p></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 16, marginTop: 18 }}>
            {[
              { n: 1, t: 'Discovery Call', d: 'We work to understand your hiring goals and identify where your team needs the most support…' },
              { n: 2, t: 'Training & Selection', d: 'Landed selects and shares the perfect fit from our pool of pre-vetted candidates…' },
              { n: 3, t: 'Kickoff & Placement', d: 'We introduce you to your talent, ensure everyone is set up for success, and kick off the engagement…' },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <Card style={{ padding: 18, transition: 'transform 220ms ease' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(86,101,241,0.3)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.12)' }}>{s.n}</div>
                    <GradientText>{s.t}</GradientText>
                  </div>
                  <p style={{ color: '#cbd0d7' }}>{s.d}</p>
                  <div style={{ height: 120, borderRadius: 12, background: '#0b1524' }} />
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6th container: Feature grid with pricing box */}
      <section style={{ position: 'relative', padding: '70px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
          <div>
            <Reveal><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { t: 'Save 60–70% on salaries', d: 'Landed provides huge savings by hiring the best overseas talent.' },
                { t: 'Hire fast, usually within 2 weeks', d: 'We place pre-vetted talent quickly and train them to work with you.' },
                { t: 'Managed end-to-end', d: 'We manage communication, performance, process, and development.' },
                { t: 'Zero headaches', d: 'We handle payroll, benefits, time-off, and compliance.' },
              ].map((f) => (
                <Card key={f.t} style={{ padding: 22, borderRadius: 20 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{ width: 28, height: 28, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>✓</div>
                    <div>
                      <GradientText style={{ fontWeight: 800 }}>{f.t}</GradientText>
                      <div style={{ color: '#9097a6' }}>{f.d}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div></Reveal>
            <Reveal delay={160}>
              <Card style={{ marginTop: 12, padding: 22, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ color: '#fff', fontWeight: 900, fontSize: 24 }}>From $3,000</div>
                  <div style={{ color: '#9097a6' }}>Per Month</div>
                </div>
                <CTAButton>Hire with Landed →</CTAButton>
              </Card>
            </Reveal>
          </div>
          <div style={{ position: 'relative', minHeight: 380 }}>
            <Reveal>
              <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                <div style={{ position: 'relative', width: 320, height: 320 }}>
                  {[80, 120, 160].map((r, i) => (
                    <div key={i} style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: r, height: r, borderRadius: '50%', border: '1px dotted rgba(255,255,255,0.18)' }} />
                  ))}
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) rotate(${i * 60}deg) translate(80px)`, width: 42, height: 42, borderRadius: '50%', background: '#111', border: '1px solid rgba(255,255,255,0.12)' }} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7th container: Closing CTA with glow near button */}
      <section style={{ position: 'relative', padding: '70px 20px',overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 26, alignItems: 'center' }}>
          <div>
            <Reveal>
              <GradientText as="h3" style={{ fontSize: 34, fontWeight: 900, marginTop: 0 }}>Landed Embedded Talent provides every hiring advantage</GradientText>
            </Reveal>
            <Reveal delay={100}><p style={{ color: '#414563' }}>Our team is ready to place your perfect hire. It's quick, easy, and affordable.</p></Reveal>
            <div style={{ position: 'relative', display: 'inline-block' ,overflow: "hidden" }}>
             <Glow width={1000} height={400} color="#070d5dff" opacity={0.6} style={{ top: "-20%", left: "-15%" }} />

              <CTAButton>Start Hiring</CTAButton>
            </div>
          </div>
          <div>
            <Card style={{ height: 260, background: '#0b1524' }} />
          </div>
        </div>
      </section>
    </main>
  );
}