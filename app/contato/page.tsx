export default function Contato() {
  return (
    <main className="page-content">
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
            <div>
              <h2 className="drama-text" style={{ fontSize: "5rem", color: 'var(--primary)' }}>Contate-nos.</h2>
              <p style={{ marginTop: "30px", fontSize: "1.2rem", opacity: 0.8 }}>
                Garanta seu horário e experimente o padrão de cuidado da Barbearia Dom Ricardo.
              </p>
              
              <div style={{ marginTop: "60px" }}>
                <div style={{ marginBottom: "40px" }}>
                  <span className="mono-text">WhatsApp Agendamentos</span>
                  <a href="https://wa.me/5515991234567" target="_blank" style={{ fontSize: "2rem", fontWeight: "800", display: "block", color: "white" }}>15 99123-4567</a>
                </div>
                <div style={{ marginBottom: "40px" }}>
                  <span className="mono-text">Localização</span>
                  <span style={{ fontSize: "1.5rem", fontWeight: "700", display: "block", color: "white" }}>Sorocaba, SP.</span>
                </div>
                <div>
                  <span className="mono-text">Horário</span>
                  <p style={{ fontSize: "1.1rem", marginTop: '0.5rem', opacity: 0.7 }}>Terça a Sexta: 09h às 20h</p>
                  <p style={{ fontSize: "1.1rem", opacity: 0.7 }}>Sábado: 08h às 18h</p>
                </div>
              </div>
            </div>
            
            <div className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', border: 'none' }}>
              <form action="#" method="POST">
                <div style={{ marginBottom: "25px" }}>
                  <label className="mono-text">SEU NOME</label>
                  <input type="text" required style={{ width: "100%", padding: "1.2rem", background: "#000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "1rem", color: "white", fontFamily: "inherit", marginTop: '8px' }} />
                </div>
                <div style={{ marginBottom: "25px" }}>
                  <label className="mono-text">SERVIÇO DESEJADO</label>
                  <select style={{ width: "100%", padding: "1.2rem", background: "#000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "1rem", color: "white", fontFamily: "inherit", marginTop: '8px' }}>
                    <option value="1">Corte Masculino</option>
                    <option value="2">Barba Completa</option>
                    <option value="3">Combo Corte + Barba</option>
                    <option value="4">Tratamentos</option>
                    <option value="5">Day Use Noivo</option>
                  </select>
                </div>
                <div style={{ marginBottom: "35px" }}>
                  <label className="mono-text">WHATSAPP</label>
                  <input type="tel" required style={{ width: "100%", padding: "1.2rem", background: "#000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "1rem", color: "white", fontFamily: "inherit", marginTop: '8px' }} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Solicitar Disponibilidade</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
