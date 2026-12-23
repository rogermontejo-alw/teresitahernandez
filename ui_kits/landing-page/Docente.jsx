const { Eyebrow, Badge } = window.TeresitaHernNdezEstheticDentistryDesignSystem_0dd396;

function Docente() {
  const [open, setOpen] = React.useState(false);
  const pStyle = {fontFamily:"var(--font-body)",fontSize:"var(--text-body)",color:"var(--text-secondary)",lineHeight:"var(--leading-normal)",maxWidth:640};
  const bio = [
    "Cirujano Dentista egresada con honores por la Universidad Autónoma de Yucatán (UADY) y especialista certificada por el Consejo Mexicano de Rehabilitación Oral y Maxilofacial desde 2012.",
    "Realizó la especialidad en Prostodoncia (2006–2009) en el Eastman Institute for Oral Health de la University of Rochester (Nueva York), institución miembro de la prestigiosa Association of American Universities (AAU), ubicada en el Top 50 de universidades de Estados Unidos (U.S. News) y dentro del 0.5% superior a nivel mundial (CWUR), cuyo instituto odontológico figura en el Top 12 nacional en financiamiento de investigación por los Institutos Nacionales de Salud (NIH/NIDCR). Su posgrado —acreditado oficialmente por CODA dentro de la red ADEA— es altamente selectivo y admite únicamente a 3 residentes por año, convirtiéndola en la primera mujer mexicana en ser admitida en este programa y, hasta hoy, la única especialista en la península de Yucatán formada en dicha institución.",
    "Complementó su perfil clínico con un diplomado en Implantología CAD-CAM (UNAM) y capacitación continua junto a referentes mundiales de la odontología estética y restauradora (Pascal Magne, Christian Coachman, Florin Cofar, Gerard Chiche y Sidney Kina) en Estados Unidos, Perú y Brasil.",
    "En el ámbito educativo, cuenta con las especialidades en Docencia y en Salud Pública, así como la Maestría en Innovación Educativa (UADY). Posee más de veinte años de experiencia docente desde nivel medio hasta posgrado en instituciones como la UADY y la Benemérita Universidad Autónoma de Puebla (BUAP), además de una amplia trayectoria como conferencista nacional y actualmente es coordinadora de la especialidad en Odontología Restauradora de la Universidad del Valle de Guerrero en Mérida, Yucatán",
  ];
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
          {bio.slice(0, open ? bio.length : 1).map((t) => <p key={t} style={pStyle}>{t}</p>)}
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
