import type { Recipe } from '../data/recipes';
import './RecipeCard.css';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

export const RecipeCard = ({ recipe, onClick }: RecipeCardProps) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'fácil': return '#4ade80';
      case 'medio': return '#fbbf24';
      case 'difícil': return '#f87171';
      default: return '#94a3b8';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'aperitivo': return '🥗';
      case 'principal': return '🍖';
      case 'guarnicion': return '🍚';
      case 'postre': return '🍰';
      case 'bebida': return '🍹';
      default: return '🍽️';
    }
  };

  return (
    <article className="recipe-card" onClick={onClick}>
      <div className="recipe-card-image">
        <div className="recipe-image-placeholder">
          <span className="recipe-image-icon">{getCategoryIcon(recipe.category)}</span>
        </div>
        <div className="recipe-card-badges">
          <span className="category-badge">
            {getCategoryIcon(recipe.category)} {recipe.category}
          </span>
          <span
            className="difficulty-badge"
            style={{ backgroundColor: getDifficultyColor(recipe.difficulty) }}
          >
            {recipe.difficulty}
          </span>
        </div>
      </div>

      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.name}</h3>
        <p className="recipe-card-japanese">{recipe.nameJapanese}</p>

        <div className="recipe-card-meta">
          <div className="meta-item">
            <span className="meta-icon">⏱️</span>
            <span className="meta-text">{recipe.prepTime}</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">🍽️</span>
            <span className="meta-text">{recipe.servings} porciones</span>
          </div>
        </div>

        <p className="recipe-card-context">{recipe.context}</p>

        {recipe.chapter && (
          <div className="recipe-card-chapter">
            <span className="chapter-icon">📖</span>
            <span className="chapter-text">{recipe.chapter}</span>
          </div>
        )}

        <button className="recipe-card-button">
          Ver Receta
          <span className="button-arrow">→</span>
        </button>
      </div>
    </article>
  );
};
