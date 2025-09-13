import Navbar from "@/components/Navbar"

export default function HowWeVet(){
  const grad: React.CSSProperties = {backgroundImage:'linear-gradient(90deg,#d6dae3,#8b92a0)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent'}
  return (
    <main style={{background:'#000', color:'#cbd0d7'}}>
      <section style={{maxWidth:1100, margin:'0 auto', padding:'80px 20px'}}>
         <Navbar />
        <div style={{textAlign:'center', color:'#cbd0d7', letterSpacing:2, fontWeight:800}}>HOW WE VET</div>
        <h1 style={{...grad, textAlign:'center', fontWeight:900, fontSize:42}}>We receive thousands of applicants each month and hire only the top 0.5%</h1>
        <p style={{color:'#414563', textAlign:'center'}}>Provide images and details to complete this page with floating avatars, orbit cards, and FAQs.</p>
      </section>
    </main>
  )
}
