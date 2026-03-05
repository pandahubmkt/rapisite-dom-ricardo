export default function Sobre() {
  return (
    <main className="page-content">
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: "6rem" }}>
            <span className="mono-text">02 / NOSSA ESSÊNCIA</span>
            <h2 className="drama-text" style={{ fontSize: "5rem", marginTop: "1rem" }}>A Dom Ricardo.</h2>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
            <div>
              <p style={{ fontSize: "1.25rem", marginBottom: "2rem" }}>
                A Barbearia Dom Ricardo nasceu com o propósito de elevar o padrão do cuidado masculino em Sorocaba. Entendemos que o homem moderno busca não apenas um bom corte, mas um momento de pausa e autocuidado em sua rotina.
              </p>
              <p style={{ marginBottom: "2rem", opacity: 0.7 }}>
                Nossa história é pautada pelo respeito à tradição da barbearia clássica, combinada com o que há de mais moderno em design e técnicas de visagismo. Proporcionamos uma experiência completa, focada na excelência técnica e no conforto absoluto.
              </p>
              <div className="glass-card" style={{ background: "rgba(255,255,255,0.02)", border: "none" }}>
                <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Nossa Missão</h3>
                <p>Oferecer o mais alto padrão em beleza e bem-estar masculino, tratando cada cliente com o respeito e a exclusividade que ele merece.</p>
              </div>
            </div>
            <div className="glass-card" style={{ height: "600px", padding: "0", overflow: "hidden" }}>
              <img src="https://images.unsplash.com/photo-1592647420148-bfcc177e2117?auto=format&fit=crop&q=80&w=1000" alt="Tradicao" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>

          <div style={{ marginTop: '100px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            <div className="glass-card">
              <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Especialistas</h3>
              <p style={{ opacity: 0.7 }}>Nossa equipe é altamente treinada nas melhores técnicas mundiais de corte e barba.</p>
            </div>
            <div className="glass-card">
              <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Conforto</h3>
              <p style={{ opacity: 0.7 }}>Ambiente climatizado, poltronas de couro premium e trilha sonora selecionada.</p>
            </div>
            <div className="glass-card">
              <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Day Use Noivo</h3>
              <p style={{ opacity: 0.7 }}>Serviço exclusivo para preparar o noivo e seus padrinhos com todo o requinte para o grande dia.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
