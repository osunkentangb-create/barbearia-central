import React, { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-gold">✦</span> Barbearia Central
        </div>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a></li>
          <li><a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a></li>
          <li><a href="#equipe" onClick={() => setMenuOpen(false)}>Equipe</a></li>
          <li><a href="#agendamento" onClick={() => setMenuOpen(false)}>Agendar</a></li>
          <li><a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a></li>
        </ul>
        <a href="tel:+5511914833308" className="navbar-phone">📞 (11) 91483-3308</a>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">✦ Santo André, SP — Parque das Nações</p>
          <h1>O corte certo.<br/>Do jeito que você merece.</h1>
          <p className="hero-sub">Barbearia masculina no coração de Santo André.<br/>Precisão, estilo e respeito pelo seu tempo.</p>
          <div className="hero-badges">
            <span>⭐ 4.8</span>
            <span>34 avaliações</span>
            <span>Unidade II Prime</span>
          </div>
          <a href="#agendamento" className="btn-gold">Agendar Agora</a>
        </div>
      </section>

      {/* SOBRE */}
      <section className="sobre" id="sobre">
        <div className="sobre-item">
          <div className="sobre-icon">💈</div>
          <div>
            <h3>Cortes de Precisão</h3>
            <p>Cada detalhe importa. Do degradê ao corte clássico, perfeição em cada visita.</p>
          </div>
        </div>
        <div className="sobre-item">
          <div className="sobre-icon">🪒</div>
          <div>
            <h3>Barba Modelada</h3>
            <p>Navalha afiada, técnica apurada. Sua barba tratada com o cuidado que ela merece.</p>
          </div>
        </div>
        <div className="sobre-item">
          <div className="sobre-icon">👑</div>
          <div>
            <h3>Experiência Prime</h3>
            <p>Ambiente exclusivo, atendimento personalizado. Aqui você é tratado como rei.</p>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="servicos" id="servicos">
        <div className="section-header">
          <h2>Nossos Serviços</h2>
          <p>Qualidade e estilo com o melhor preço da região</p>
        </div>
        <div className="servicos-grid">
          <div className="servico-card">
            <div className="servico-icon">✂️</div>
            <h3>Corte Simples</h3>
            <p>Tesoura ou máquina, do seu jeito</p>
            <span className="preco">R$ 25</span>
          </div>
          <div className="servico-card">
            <div className="servico-icon">🪒</div>
            <h3>Barba</h3>
            <p>Modelagem e acabamento com navalha</p>
            <span className="preco">R$ 35</span>
          </div>
          <div className="servico-card destaque">
            <div className="servico-badge">Mais Popular</div>
            <div className="servico-icon">💈</div>
            <h3>Corte + Barba</h3>
            <p>O combo completo para o homem moderno</p>
            <span className="preco">R$ 50</span>
          </div>
          <div className="servico-card">
            <div className="servico-icon">✦</div>
            <h3>Sobrancelha</h3>
            <p>Desenho e acabamento preciso</p>
            <span className="preco">A consultar</span>
          </div>
          <div className="servico-card">
            <div className="servico-icon">💆</div>
            <h3>Hidratação</h3>
            <p>Tratamento para cabelo e barba</p>
            <span className="preco">A consultar</span>
          </div>
          <div className="servico-card">
            <div className="servico-icon">⚡</div>
            <h3>Pacotes Especiais</h3>
            <p>Planos mensais com condições exclusivas</p>
            <span className="preco">A consultar</span>
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section className="equipe" id="equipe">
        <div className="section-header light">
          <h2>Nossa Equipe</h2>
          <p>Profissionais apaixonados pelo que fazem</p>
        </div>
        <div className="equipe-grid">
          <div className="barber-card">
            <div className="barber-avatar">💈</div>
            <h3>Barbeira</h3>
            <p className="barber-titulo">Master Barber · Fundador</p>
            <p className="barber-bio">Especialista em cortes modernos e clássicos. Precisão e atenção ao detalhe em cada atendimento.</p>
            <a href="tel:+5511914833308" className="barber-contact">📞 Agendar com ele</a>
          </div>
        </div>
      </section>

      {/* AGENDAMENTO */}
      <section className="agendamento" id="agendamento">
        <div className="section-header">
          <h2>Faça seu Agendamento</h2>
          <p>Reserve seu horário e não fique na fila</p>
        </div>
        <div className="agendamento-container">
          <div className="agendamento-info">
            <h3>Informações</h3>
            <div className="info-item">
              <span>📍</span>
              <div>
                <strong>Endereço</strong>
                <p>Av. Estados Unidos<br/>Parque das Nações<br/>Santo André - SP</p>
              </div>
            </div>
            <div className="info-item">
              <span>📞</span>
              <div>
                <strong>Telefone / WhatsApp</strong>
                <p>(11) 91483-3308</p>
              </div>
            </div>
            <div className="info-item">
              <span>🕐</span>
              <div>
                <strong>Horário</strong>
                <p>Seg - Sáb: 9h às 20h<br/>Dom: Consultar</p>
              </div>
            </div>
            <a
              href="https://wa.me/5511914833308?text=Olá! Gostaria de agendar um horário."
              className="btn-whatsapp"
              target="_blank"
              rel="noreferrer"
            >
              💬 Agendar pelo WhatsApp
            </a>
          </div>
          <div className="agendamento-form">
            <div className="form-group">
              <label>Nome completo</label>
              <input type="text" placeholder="Seu nome" />
            </div>
            <div className="form-group">
              <label>Telefone</label>
              <input type="tel" placeholder="(11) 99999-9999" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Data</label>
                <input type="date" />
              </div>
              <div className="form-group">
                <label>Hora</label>
                <input type="time" />
              </div>
            </div>
            <div className="form-group">
              <label>Serviço</label>
              <select>
                <option>Corte Simples — R$ 25</option>
                <option>Barba — R$ 35</option>
                <option>Corte + Barba — R$ 50</option>
                <option>Sobrancelha — A consultar</option>
                <option>Pacote Especial — A consultar</option>
              </select>
            </div>
            <button className="btn-gold" style={{width: '100%', border: 'none', cursor: 'pointer'}}>
              Confirmar Agendamento
            </button>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="contato" id="contato">
        <div className="section-header light">
          <h2>Fale Conosco</h2>
          <p>Tem alguma dúvida? Manda uma mensagem!</p>
        </div>
        <div className="contato-grid">
          <div className="contato-card">
            <span>📍</span>
            <strong>Endereço</strong>
            <p>Av. Estados Unidos, Parque das Nações, Santo André - SP</p>
          </div>
          <div className="contato-card">
            <span>📞</span>
            <strong>Telefone</strong>
            <p>(11) 91483-3308</p>
          </div>
          <div className="contato-card">
            <span>⭐</span>
            <strong>Avaliação</strong>
            <p>4.8 no Google · 34 avaliações</p>
          </div>
        </div>
        <div className="map-container">
          <iframe
            title="Localização Barbearia Central"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.5!2d-46.5280!3d-23.6580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.+Estados+Unidos+-+Parque+das+Na%C3%A7%C3%B5es%2C+Santo+Andr%C3%A9+-+SP!5e0!3m2!1spt-BR!2sbr!4v1"
            width="100%"
            height="100%"
            style={{border: 0}}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3><span className="logo-gold">✦</span> Barbearia Central</h3>
            <p>Unidade II Prime · Parque das Nações<br/>Santo André - SP</p>
          </div>
          <div className="footer-links">
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#equipe">Equipe</a>
            <a href="#agendamento">Agendar</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Barbearia Central S.A — Todos os direitos reservados</p>
        </div>
      </footer>

    </div>
  );
}

export default App;