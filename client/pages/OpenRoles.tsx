export default function OpenRoles(){
  const grad: React.CSSProperties = {backgroundImage:'linear-gradient(90deg,#d6dae3,#8b92a0)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent'}
  return (
    <main style={{background:'#000', color:'#cbd0d7', minHeight:'70vh'}}>
      <section style={{maxWidth:1200, margin:'0 auto', padding:'70px 20px'}}>
        <h1 style={{...grad, fontWeight:900, fontSize:38, marginTop:0}}>Open Roles</h1>
        <p style={{color:'#414563'}}>We’re curating current openings. Tell me which roles to list and any application links, and I’ll publish them here.</p>
      </section>
    </main>
  )
}
