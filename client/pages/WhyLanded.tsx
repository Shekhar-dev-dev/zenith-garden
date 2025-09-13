import Navbar from "@/components/Navbar"

export default function WhyLanded(){
  const grad: React.CSSProperties = {backgroundImage:'linear-gradient(90deg,#d6dae3,#8b92a0)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent'}
  return (
    <main style={{background:'#000', color:'#cbd0d7'}}>
      <section style={{maxWidth:1100, margin:'0 auto', padding:'96px 20px'}}>
        <Navbar />
        <h1 style={{...grad, fontWeight:900, fontSize:96, lineHeight:1.02, letterSpacing:'-0.02em', marginTop:0}}>Landed helps you hire the best overseas talent affordably and easily.</h1>
        <div style={{background:'#fff', color:'#414563', borderRadius:8, padding:40, maxWidth:720, marginTop:40}}>This certificate card content will be built next. Provide any exact copy/assets to finalize pixel-perfect details.</div>
      </section>
    </main>
  )
}
