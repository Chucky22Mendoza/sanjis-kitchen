import type { Recipe } from '../data/recipes';
import { RecipeCard } from './RecipeCard';
import './RecipeGrid.css';

interface RecipeGridProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

export const RecipeGrid = ({ recipes, onRecipeClick }: RecipeGridProps) => {
  if (recipes.length === 0) {
    return (
      <div className="no-recipes">
        <div className="no-recipes-icon">🔍</div>
        <h3 className="no-recipes-title">No se encontraron recetas</h3>
        <p className="no-recipes-text">
          Intenta ajustar tus filtros o la consulta de búsqueda para encontrar lo que buscas.
        </p>
      </div>
    );
  }

  return (
    <div className="recipe-grid">
      {recipes.map((recipe, index) => (
        <div
          key={recipe.id}
          className="recipe-grid-item"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <RecipeCard recipe={recipe} onClick={() => onRecipeClick(recipe)} />
        </div>
      ))}
    </div>
  );
};
