import '../styles/FilterBar.css';

const FilterBar = ({ filter, setFilter, search, setSearch, total, completed, active }) => {
  return (
    <div className="filter-bar">
      <div className="filter-controls">
        <div className="search-container">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по задачам..."
            className="search-input"
          />
          {search && (
            <button 
              className="clear-search-btn"
              onClick={() => setSearch('')}
              title="Очистить поиск"
            >
              ✕
            </button>
          )}
        </div>
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Все ({total})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Активные ({active})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Выполненные ({completed})
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;