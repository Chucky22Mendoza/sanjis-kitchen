import { useEffect } from 'react';
import type { Recipe } from '../data/recipes';
import './RecipeModal.css';

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export const RecipeModal = ({ recipe, onClose }: RecipeModalProps) => {
  useEffect(() => {
    if (recipe) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [recipe]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (recipe) {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [recipe, onClose]);

  if (!recipe) return null;

  const getDifficultyStars = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '⭐';
      case 'medium': return '⭐⭐';
      case 'hard': return '⭐⭐⭐';
      default: return '⭐';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'appetizer': return '🥗';
      case 'main': return '🍖';
      case 'side': return '🍚';
      case 'dessert': return '🍰';
      case 'drink': return '🍹';
      default: return '🍽️';
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar modal">
          ✕
        </button>

        <div className="modal-header">
          <div className="modal-header-icon">{getCategoryIcon(recipe.category)}</div>
          <div className="modal-header-text">
            <h2 className="modal-title">{recipe.name}</h2>
            <p className="modal-japanese">{recipe.nameJapanese}</p>
          </div>
        </div>

        <div className="modal-meta-grid">
          <div className="modal-meta-item">
            <span className="modal-meta-label">Dificultad</span>
            <span className="modal-meta-value">{getDifficultyStars(recipe.difficulty)} {recipe.difficulty}</span>
          </div>
          <div className="modal-meta-item">
            <span className="modal-meta-label">Tiempo de Preparación</span>
            <span className="modal-meta-value">⏱️ {recipe.prepTime}</span>
          </div>
          <div className="modal-meta-item">
            <span className="modal-meta-label">Porciones</span>
            <span className="modal-meta-value">🍽️ {recipe.servings}</span>
          </div>
          <div className="modal-meta-item">
            <span className="modal-meta-label">Categoría</span>
            <span className="modal-meta-value">{getCategoryIcon(recipe.category)} {recipe.category}</span>
          </div>
        </div>

        {recipe.chapter && (
          <div className="modal-chapter">
            <span className="modal-chapter-icon">📖</span>
            <div className="modal-chapter-content">
              <span className="modal-chapter-label">Referencia de One Piece</span>
              <span className="modal-chapter-value">{recipe.chapter}</span>
            </div>
          </div>
        )}

        <div className="modal-context">
          <h3 className="modal-section-title">
            <span className="section-icon">📜</span>
            Historia Detrás del Platillo
          </h3>
          <p className="modal-context-text">{recipe.context}</p>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3 className="modal-section-title">
              <span className="section-icon">🥘</span>
              Ingredientes
            </h3>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="ingredient-item">
                  <span className="ingredient-bullet">•</span>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">
              <span className="section-icon">👨‍🍳</span>
              Instrucciones
            </h3>
            <ol className="instructions-list">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="instruction-item">
                  <span className="instruction-number">{index + 1}</span>
                  <span className="instruction-text">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-footer-quote">
            <span className="quote-icon">💭</span>
            <p className="quote-text">
              "¡El trabajo de un cocinero es hacer comida que haga sonreír a la gente!" - Sanji
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
