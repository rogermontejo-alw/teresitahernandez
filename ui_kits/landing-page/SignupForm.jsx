const { Button } = window.TeresitaHernNdezEstheticDentistryDesignSystem_0dd396;

// Todos los botones de inscripción abren WhatsApp con este mensaje.
const WHATSAPP_NUMBER = "529996221741";
const WHATSAPP_MESSAGE = "Hola Dra. Teresita, he revisado la información, costos y temario del Diplomado en Odontología Estética en la web y quisiera inscribirme.";
window.WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

function SignupForm() {
  return (
    <section id="signup-form" data-screen-label="11 · Inscripción" style={{background:"var(--navy-900)",padding:"96px 32px"}}>
      <div className="signup-card" style={{maxWidth:640,margin:"0 auto",background:"var(--white)",borderRadius:"var(--radius-lg)",padding:40,boxShadow:"var(--shadow-lg)",textAlign:"center"}}>
        <h2 style={{fontSize:"var(--text-display-sm)",marginBottom:8}}>Aparta tu lugar o resuelve tus dudas</h2>
        <p style={{fontFamily:"var(--font-body)",color:"var(--text-secondary)",marginTop:0,marginBottom:28}}>
          Cupo limitado a 6 alumnos por generación. Escríbenos por WhatsApp y la Dra. Teresita te responde directamente.
        </p>
        <Button href={window.WHATSAPP_URL} variant="primary" size="lg">Escribir por WhatsApp</Button>
      </div>
    </section>
  );
}
window.SignupForm = SignupForm;
