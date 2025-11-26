import { useState } from 'react';
import { categories, difficulties } from '../data/recipes';
import './Filters.css';

interface FiltersProps {
  selectedCategory: string;
  selectedDifficulty: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onDifficultyChange: (difficulty: string) => void;
  onSearchChange: (query: string) => void;
}

export const Filters = ({
  selectedCategory,
  selectedDifficulty,
  searchQuery,
  onCategoryChange,
  onDifficultyChange,
  onSearchChange,
}: FiltersProps) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="filters">
      <div className="container">
        {/* Search Bar */}
        <div className={`search-container ${isSearchFocused ? 'focused' : ''}`}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Buscar recetas por nombre o ingredientes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
          {searchQuery && (
            <button
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="filter-section">
          <h3 className="filter-title">
            <span className="filter-icon">🍽️</span>
            Categorías
          </h3>
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(category.id)}
              >
                <span className="filter-btn-text">{category.name}</span>
                <span className="filter-btn-japanese">{category.nameJapanese}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Filters */}
        <div className="filter-section">
          <h3 className="filter-title">
            <span className="filter-icon">👨‍🍳</span>
            Nivel de Dificultad
          </h3>
          <div className="filter-buttons">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty.id}
                className={`filter-btn difficulty ${selectedDifficulty === difficulty.id ? 'active' : ''}`}
                onClick={() => onDifficultyChange(difficulty.id)}
              >
                <span className="difficulty-icon">{difficulty.icon}</span>
                <span className="filter-btn-text">{difficulty.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Summary */}
        {(selectedCategory !== 'all' || selectedDifficulty !== 'all' || searchQuery) && (
          <div className="active-filters">
            <span className="active-filters-label">Filtros activos:</span>
            <div className="active-filters-tags">
              {selectedCategory !== 'all' && (
                <span className="filter-tag">
                  {categories.find(c => c.id === selectedCategory)?.name}
                  <button onClick={() => onCategoryChange('all')} aria-label="Eliminar filtro">✕</button>
                </span>
              )}
              {selectedDifficulty !== 'all' && (
                <span className="filter-tag">
                  {difficulties.find(d => d.id === selectedDifficulty)?.name}
                  <button onClick={() => onDifficultyChange('all')} aria-label="Eliminar filtro">✕</button>
                </span>
              )}
              {searchQuery && (
                <span className="filter-tag">
                  Búsqueda: "{searchQuery}"
                  <button onClick={() => onSearchChange('')} aria-label="Eliminar filtro">✕</button>
                </span>
              )}
              <button
                className="clear-all-btn"
                onClick={() => {
                  onCategoryChange('all');
                  onDifficultyChange('all');
                  onSearchChange('');
                }}
              >
                Limpiar todo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
