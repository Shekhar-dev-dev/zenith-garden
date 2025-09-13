import Reveal from "@/components/Reveal";
import { CTAButton, GradientText } from "@/components/Design";

export default function Pricing(){
  return (
    <main style={{background:'#000', color:'#cbd0d7'}}>
      {/* Section 1: Hero + form */}
      <section style={{maxWidth:1200, margin:'0 auto', padding:'70px 20px', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:26}}>
        <div>
          <Reveal><GradientText as="h1" style={{fontWeight:900, fontSize:40, marginTop:0}}>Hire elite talent managed end-to-end while saving up to 70%.</GradientText></Reveal>
          <Reveal delay={80}><div style={{color:'#414563', fontWeight:700}}>Landed embedded talent starts at $3,000/mo</div></Reveal>
          <Reveal delay={120}>
            <ul style={{marginTop:14, color:'#ccc'}}>
              {['HR, Compliance, Payroll included', 'Guaranteed Replacement', 'Full-Time Hire', 'Managed End-to-End'].map((t)=> (<li key={t} style={{margin:'6px 0'}}>{t}</li>))}
            </ul>
          </Reveal>
          <Reveal delay={160}><div style={{marginTop:20, display:'flex', gap:12, flexWrap:'wrap'}}>
            {['Brex','1440','Fountain','Good Inside'].map((t)=> (<div key={t} style={{border:'1px solid #333', padding:'8px 14px', borderRadius:999}}>{t}</div>))}
          </div></Reveal>
        </div>
        <div>
          <div style={{background:'#111', border:'1px solid #333', borderRadius:20, padding:20}}>
            <form onSubmit={(e)=>{e.preventDefault(); alert('Submitted');}}>
              {[
                'First Name*','Last Name*','Work Email*','Company Name*','Website URL*',
              ].map((p)=> (
                <div key={p} style={{marginBottom:10}}>
                  <label style={{display:'block', fontSize:12, marginBottom:6, color:'#7a7a7a'}}>{p}</label>
                  <input required style={{width:'100%', background:'#1a1a1a', border:'1px solid #333', color:'#f5f5f5', borderRadius:12, padding:'12px 14px'}} placeholder={p.replace('*','')} />
                </div>
              ))}
              {[
                'How big is your marketing team?','Which role is your highest priority?','Are you looking for a full-time hire?','How soon are you looking to start?','How did you hear about us?'
              ].map((p)=> (
                <div key={p} style={{marginBottom:10}}>
                  <label style={{display:'block', fontSize:12, marginBottom:6, color:'#7a7a7a'}}>{p}</label>
                  <select style={{width:'100%', background:'#1a1a1a', border:'1px solid #333', color:'#f5f5f5', borderRadius:12, padding:'12px 14px'}}>
                    <option>Choose…</option>
                    <option>Option 1</option>
                    <option>Option 2</option>
                    <option>Option 3</option>
                  </select>
                </div>
              ))}
              <CTAButton style={{width:'100%', marginTop:12}}>Submit</CTAButton>
            </form>
          </div>
        </div>
      </section>

      {/* Section 2: Advantage cards */}
      <section style={{maxWidth:1200, margin:'0 auto', padding:'40px 20px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:26}}>
        <div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
            {[{t:'Save 60-70% on salaries.',d:'Landed provides huge savings by hiring the best overseas talent.'},
              {t:'Managed End-to-End',d:'We manage communication, performance, process, and continued development.'},
              {t:'Hire fast, usually within 2 weeks.',d:'We place pre-vetted talent quickly and train them to work with you.'},
              {t:'Zero HR Headaches',d:'We handled payroll, benefits, time-off, and compliance.'}].map((c)=> (
              <div key={c.t} style={{background:'#111', border:'1px solid #333', borderRadius:20, padding:18}}>
                <GradientText style={{fontWeight:800}}>{c.t}</GradientText>
                <div style={{color:'#ccc'}}>{c.d}</div>
              </div>
            ))}
          </div>
          <div style={{background:'#111', border:'1px solid #333', borderRadius:20, padding:18, marginTop:12}}>
            <GradientText style={{fontWeight:900}}>Starts from $3,000/mo</GradientText>
          </div>
        </div>
        <div>
          <GradientText as="h2" style={{fontSize:28, fontWeight:900, marginTop:0}}>Landed Embedded Talent provides every advantage</GradientText>
          <p style={{color:'#ccc'}}>With Landed, you gain access to elite overseas talent while saving significantly on salaries and removing HR complexity. Every placement is fully managed, streamlined, and tailored to your business needs.</p>
          <ul>
            {['Save 60-70% on salaries – hire the best overseas talent.','Managed End-to-End – streamlined communication & performance oversight.','Hire fast – usually within 2 weeks.','Zero HR Headaches – payroll, benefits, compliance handled for you.'].map((t)=> (
              <li key={t} style={{margin:'8px 0'}}>
                <GradientText style={{fontWeight:700}}>{t.split(' – ')[0]}</GradientText>
                <span style={{color:'#ccc'}}> – {t.split(' – ')[1]}</span>
              </li>
            ))}
          </ul>
          <GradientText style={{fontWeight:900}}>Starts from $3,000/mo</GradientText>
        </div>
      </section>

      {/* Section 3: Simple, transparent pricing */}
      <section style={{maxWidth:1200, margin:'0 auto', padding:'40px 20px'}}>
        <GradientText as="h2" style={{fontSize:32, fontWeight:900, textAlign:'center', marginTop:0}}>Simple, transparent pricing.</GradientText>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, minmax(0, 1fr))', gap:16, marginTop:16}}>
          {[
            {title:'Junior', price:'$3,000', features:['Fluent in English','1-2 Years Experience','Fully Managed']},
            {title:'Mid-Level', price:'$4,000', features:['Fluent in English','3-4 Years Experience','Fully Managed']},
            {title:'Senior', price:'$4,500', features:['Fluent in English','4+ Years Experience','Fully Managed']},
          ].map((p)=> (
            <div key={p.title} style={{background:'#060e17', border:'1px solid rgba(255,255,255,0.08)', borderRadius:20, padding:20}}>
              <GradientText style={{fontWeight:900}}>{p.title}</GradientText>
              <ul style={{margin:'10px 0', color:'#ccc'}}>
                {p.features.map((f)=> (<li key={f} style={{margin:'6px 0'}}>✓ {f}</li>))}
              </ul>
              <GradientText style={{fontWeight:900, fontSize:24}}>{p.price}</GradientText>
              <div style={{color:'#7a7a7a'}}>Per Month</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
