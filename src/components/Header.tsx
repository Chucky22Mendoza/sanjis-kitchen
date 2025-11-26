import './Header.css';

export const Header = () => {
  return (
    <header className="header">
      <div className="header-background"></div>
      <div className="container">
        <div className="header-content">
          <div className="logo-section animate-slide-in">
            <div className="chef-hat">👨‍🍳</div>
            <div className="logo-text">
              <h1 className="logo-title">
                La Cocina de Sanji
                <span className="logo-subtitle">サンジの台所</span>
              </h1>
            </div>
          </div>
          <p className="header-description animate-fade-in">
            Descubre las obras maestras culinarias del chef de los Piratas del Sombrero de Paja.
            Cada receta cuenta una historia de la Grand Line.
          </p>
          <div className="header-stats animate-fade-in">
            <div className="stat-item">
              <span className="stat-number">12</span>
              <span className="stat-label">Recetas</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">5</span>
              <span className="stat-label">Categorías</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">∞</span>
              <span className="stat-label">Pasión</span>
            </div>
          </div>
        </div>
      </div>
      <div className="header-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z" fill="rgba(15, 45, 74, 0.3)"></path>
        </svg>
      </div>
    </header>
  );
};
