import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { RecipeGrid } from './components/RecipeGrid';
import { RecipeModal } from './components/RecipeModal';
import { Footer } from './components/Footer';
import { recipes } from './data/recipes';
import type { Recipe } from './data/recipes';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      // Category filter
      const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;

      // Difficulty filter
      const matchesDifficulty = selectedDifficulty === 'all' || recipe.difficulty === selectedDifficulty;

      // Search filter
      const matchesSearch = searchQuery === '' ||
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.nameJapanese.includes(searchQuery) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase())) ||
        recipe.context.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesDifficulty && matchesSearch;
    });
  }, [selectedCategory, selectedDifficulty, searchQuery]);

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="container">
          <Filters
            selectedCategory={selectedCategory}
            selectedDifficulty={selectedDifficulty}
            searchQuery={searchQuery}
            onCategoryChange={setSelectedCategory}
            onDifficultyChange={setSelectedDifficulty}
            onSearchChange={setSearchQuery}
          />

          <div className="results-header">
            <h2 className="results-title">
              {filteredRecipes.length} {filteredRecipes.length === 1 ? 'Receta' : 'Recetas'} Encontradas
            </h2>
            <p className="results-subtitle">
              {selectedCategory !== 'all' && `en ${selectedCategory} • `}
              {selectedDifficulty !== 'all' && `nivel ${selectedDifficulty} • `}
              Haz clic en cualquier receta para ver los detalles
            </p>
          </div>

          <RecipeGrid
            recipes={filteredRecipes}
            onRecipeClick={setSelectedRecipe}
          />
        </div>
      </main>

      <Footer />

      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default App;
