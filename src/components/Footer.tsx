import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 C150,0 350,100 600,50 C850,0 1050,100 1200,50 L1200,0 L0,0 Z" fill="rgba(15, 45, 74, 0.3)"></path>
        </svg>
      </div>

      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="footer-logo-icon">👨‍🍳</span>
              <div className="footer-logo-text">
                <h3 className="footer-logo-title">La Cocina de Sanji</h3>
                <p className="footer-logo-subtitle">サンジの台所</p>
              </div>
            </div>
            <p className="footer-description">
              Un tributo al mejor chef de la Grand Line.
              Trayendo las aventuras culinarias de One Piece a tu cocina.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Acerca de</h4>
            <p className="footer-section-text">
              Esta colección de recetas está inspirada en el libro de cocina oficial de Sanji
              publicado por Eiichiro Oda. Cada receta incluye referencias a
              los capítulos del manga y anime donde aparecieron.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">One Piece</h4>
            <p className="footer-section-text">
              One Piece es creado por Eiichiro Oda y publicado por Shueisha.
              Este es un tributo hecho para celebrar el arte culinario
              del chef de los Piratas del Sombrero de Paja.
            </p>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2025 La Cocina de Sanji.
          </p>
          <div className="footer-links">
            <span className="footer-link">Hecho con 💛 para los fans de One Piece por <a href="https://github.com/Chucky22Mendoza" target="_blank">Chucky22Mendoza</a></span>
          </div>
        </div>

        <div className="footer-quote">
          <p className="quote-text">
            "¡Nunca dejaré que nadie pase hambre!" - Sanji
          </p>
        </div>
      </div>
    </footer>
  );
};
