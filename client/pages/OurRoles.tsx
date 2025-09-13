import Navbar from "@/components/Navbar"

export default function OurRoles(){
  const grad: React.CSSProperties = {backgroundImage:'linear-gradient(90deg,#d6dae3,#8b92a0)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent'}
  return (
    <main style={{background:'#000', minHeight:'70vh', color:'#cbd0d7'}}>
      <section style={{maxWidth:1200, margin:'0 auto', padding:'70px 20px'}}>
        <Navbar />
        <h1 style={{...grad, fontWeight:900, fontSize:38, marginTop:0}}>Embedded marketing talent that helps ambitious teams unlock new growth and huge savings.</h1>
        <p style={{color:'#414563'}}>This page will list roles with interactive cards. Tell me which roles to prioritize and any assets to use, and I’ll complete it.</p>
      </section>
    </main>
  )
}
