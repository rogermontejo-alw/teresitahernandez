const { Eyebrow, Badge } = window.TeresitaHernNdezEstheticDentistryDesignSystem_0dd396;

function Docente() {
  const [open, setOpen] = React.useState(false);
  const pStyle = {fontFamily:"var(--font-body)",fontSize:"var(--text-body)",color:"var(--text-secondary)",lineHeight:"var(--leading-normal)",maxWidth:640};
  const credentials = [
    "Primera mujer mexicana admitida en Prostodoncia — University of Rochester",
    "Becada por Procter & Gamble — Universidad de Washington",
    "Certificada por el Consejo Mexicano de Rehabilitación Oral y Maxilofacial",
    "Maestría en Innovación Educativa — UADY",
    "20+ años de práctica clínica",
    "20+ años de experiencia docente",
  ];
  return (
    <section data-screen-label="02 · Docente" style={{background:"var(--surface-page)",padding:"96px 32px"}}>
      <div className="docente-grid" style={{maxWidth:"var(--container-max)",margin:"0 auto",display:"grid",gridTemplateColumns:"420px 1fr",gap:56,alignItems:"start"}}>
        <div className="docente-photo" style={{aspectRatio:"4/5",background:"var(--surface-sunken)",borderRadius:"var(--radius-lg)",overflow:"hidden",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
          <img src="/assets/photos/teresita-lateral-izquierda-cutout.png?v=2" alt="Dra. Teresita Hernández Tello" style={{width:"120%",height:"auto",objectFit:"contain"}} />
        </div>
        <div>
          <Eyebrow>Tu Docente</Eyebrow>
          <h2 style={{fontSize:"var(--text-display-md)",marginBottom:20}}>Dra. Teresita Hernández Tello</h2>
          {open ? (
            <React.Fragment>
            <p style={pStyle}>
              Cirujano Dentista egresada con honores por la Universidad Autónoma de Yucatán y especialista certificada por el Consejo Mexicano de Rehabilitación Oral y Maxilofacial desde 2012. Especialista en Prostodoncia (2006–2009) por el Eastman Institute for Oral Health de la University of Rochester (Nueva York), un posgrado acreditado por CODA que admite solo a 3 residentes por año: fue la primera mujer mexicana admitida en ese programa y es, hasta hoy, la única especialista en la península de Yucatán formada ahí. Cuenta además con un diplomado en Implantología CAD-CAM (UNAM) y formación con referentes mundiales de la odontología estética: Christian Coachman, Pascal Magne, Gerard Chiche, Sidney Kina, Florin Cofar, Hirata, Clavijo, Calamita, Bezerra, Higashi, Pineyro, Carvalho y Da Silva, en Estados Unidos, Perú y Brasil.
            </p>
            <p style={pStyle}>
              En el ámbito educativo, cuenta con las especialidades en Docencia y en Salud Pública y la Maestría en Innovación Educativa (UADY). Suma más de 20 años de práctica clínica y más de 20 años de experiencia docente, desde nivel medio hasta posgrado, en instituciones como la Universidad Autónoma de Yucatán y la Benemérita Universidad Autónoma de Puebla, además de una amplia trayectoria como conferencista nacional. Actualmente es Coordinadora de la Especialidad en Odontología Restauradora en la Universidad del Valle de Guerrero, en Mérida.
            </p>
            </React.Fragment>
          ) : (
            <p style={pStyle}>
              Cirujano Dentista con honores por la UADY y especialista en Prostodoncia por la University of Rochester (Nueva York), donde fue la primera mujer mexicana admitida. Más de 20 años de práctica clínica y de docencia; actualmente coordina la Especialidad en Odontología Restauradora en la Universidad del Valle de Guerrero.
            </p>
          )}
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} style={{background:"none",border:"none",padding:0,cursor:"pointer",fontFamily:"var(--font-accent)",fontSize:15,fontWeight:600,letterSpacing:"0.04em",color:"var(--brand-primary)",textDecoration:"underline",textUnderlineOffset:4}}>
            {open ? "Leer menos ↑" : "Leer más ↓"}
          </button>
          <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:20}}>
            {credentials.map((c) => <Badge key={c} tone="ice">{c}</Badge>)}
          </div>
        </div>
      </div>
    </section>
  );
}
window.Docente = Docente;
