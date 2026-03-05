"use client";

import { useEffect } from "react";

export default function Home() {
  const whatsappLink = "https://wa.me/5515991234567?text=Olá, gostaria de agendar um horário na Barbearia Dom Ricardo!";

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <nav className="navbar">
        <div className="logo" style={{fontWeight: 800, color: 'white', fontSize: '1.2rem'}}>DOM RICARDO<span>.</span></div>
        <ul className="nav-links">
          <li><a href="/">Início</a></li>
          <li><a href="/sobre">A Barbearia</a></li>
          <li><a href="/contato">Contato</a></li>
        </ul>
        <a href={whatsappLink} target="_blank" className="btn btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '0.75rem' }}>
          Agendar Agora
        </a>
      </nav>

      <header className="hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2000')" }}>
        <div className="container">
          <div className="hero-content">
            <h1 className="animate-up">
              <span className="hero-part1" style={{fontSize: '2.5rem', fontWeight: 700, display: 'block'}}>O seu cuidado merece</span>
              <span className="drama-text" style={{fontSize: '7.5rem', display: 'block', lineHeight: 0.85, color: 'var(--primary)', marginTop: '0.5rem'}}>Excelência.</span>
            </h1>
            <p className="animate-up" style={{ margin: '2.5rem 0', maxWidth: '600px', fontSize: '1.2rem', opacity: 0.9 }}>
              Estilo clássico, atendimento premium e um ambiente pensado para o homem moderno em Sorocaba. Muito mais que um corte, uma experiência.
            </p>
            <div className="animate-up">
              <a href={whatsappLink} target="_blank" className="btn btn-primary">
                Agendar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </header>

      <section id="sobre-breve" className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'center' }}>
            <div className="animate-up">
              <span className="mono-text">Tradição & Estilo</span>
              <h2 className="drama-text" style={{ fontSize: "4.5rem", marginTop: "1rem" }}>A Experiência.</h2>
              <p style={{ marginTop: '2.5rem', fontSize: '1.1rem', opacity: 0.8 }}>
                Na Barbearia Dom Ricardo, unimos a tradição da barbearia clássica com as técnicas mais modernas. 
                Oferecemos um ambiente sofisticado onde você pode relaxar, tomar uma cerveja artesanal cortesia e sair com o visual renovado.
              </p>
              <div style={{ marginTop: '3rem' }}>
                <a href="/sobre" className="btn btn-outline">Conheça Nossa História</a>
              </div>
            </div>
            <div className="glass-card animate-up" style={{ height: "550px", padding: "0", overflow: "hidden" }}>
              <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000" alt="Ambiente Barbearia" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="section section-alt">
        <div className="container">
          <div style={{ marginBottom: '6rem' }}>
            <span className="mono-text">01 / NOSSOS SERVIÇOS</span>
            <h2 className="drama-text" style={{ fontSize: '4.5rem', marginTop: '1rem' }}>Cuidado & Precisão.</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
            <div className="glass-card animate-up" style={{ background: '#080808' }}>
              <h3 style={{ color: 'var(--primary)', fontSize: '2rem' }}>Corte</h3>
              <p style={{ marginTop: '1rem', opacity: 0.7 }}>Do clássico ao moderno, executado com precisão por especialistas em visagismo masculino.</p>
            </div>
            <div className="glass-card animate-up" style={{ background: '#080808' }}>
              <h3 style={{ color: 'var(--primary)', fontSize: '2rem' }}>Barba</h3>
              <p style={{ marginTop: '1rem', opacity: 0.7 }}>Ritual com toalha quente, navalha e produtos importados para uma finalização impecável.</p>
            </div>
            <div className="glass-card animate-up" style={{ background: '#080808' }}>
              <h3 style={{ color: 'var(--primary)', fontSize: '2rem' }}>Combo</h3>
              <p style={{ marginTop: '1rem', opacity: 0.7 }}>O cuidado completo para o seu visual. Alinhamento total de cabelo e barba em uma única sessão.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="diferenciais" className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="mono-text">Diferenciais</span>
          <h2 className="drama-text" style={{ fontSize: '5rem', margin: '1rem 0 4rem' }}>Por que a Dom Ricardo?</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
            {[
              { t: "Ambiente Premium", d: "Música selecionada e cerveja artesanal de cortesia para o seu momento." },
              { t: "Atendimento VIP", d: "Atendimento 100% personalizado, sem pressa e focado no seu estilo." },
              { t: "Sem Fila", d: "Agendamento online em 30 segundos. Respeitamos o seu tempo." },
              { t: "Produtos de Elite", d: "Utilizamos apenas as melhores marcas nacionais e importadas." }
            ].map((item, i) => (
              <div key={i} className="animate-up" style={{ padding: '2rem', borderBottom: '1px solid var(--glass-border)' }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>{item.t}</h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato-breve" className="section section-alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="glass-card animate-up" style={{ padding: '100px 40px', background: '#0D0D12', border: 'none' }}>
            <h2 className="drama-text" style={{ fontSize: '4.5rem', color: '#FFF' }}>Pronto para mudar o visual?</h2>
            <p style={{ fontSize: '1.25rem', margin: '2rem 0 4rem', opacity: 0.6, color: '#FFF' }}>Garanta seu horário agora mesmo e experimente o padrão Dom Ricardo.</p>
            <a href={whatsappLink} target="_blank" className="btn btn-primary" style={{ padding: '1.5rem 5rem', fontSize: '1.2rem' }}>
              Agendar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="section" style={{ padding: '80px 0 20px', background: '#000', color: '#fff' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px' }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.5rem' }}>DOM RICARDO<span>.</span></div>
              <p style={{ opacity: 0.4, maxWidth: '300px', marginTop: '1rem', fontSize: '0.9rem' }}>Referência em cuidado masculino e estilo clássico em Sorocaba.</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#00ff00', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>● OPEN FOR BUSINESS</div>
              <div style={{ opacity: 0.4, marginTop: '10px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>V6.2 // PREMIUM DEPLOY</div>
            </div>
          </div>
          <div style={{ marginTop: '80px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontSize: '0.75rem', opacity: 0.3 }}>
            &copy; {new Date().getFullYear()} Barbearia Dom Ricardo. Photos by <a href="https://unsplash.com" target="_blank" style={{ color: '#fff' }}>Unsplash</a> | Created by <a href="https://rapisite.com.br" target="_blank" style={{ color: '#fff' }}>RapiSite</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
