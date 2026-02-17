import { useState, useEffect } from 'react';
import { searchUsers } from '../services/githubApi';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import './Home.css';

function Home() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState('best-match');
  
  // Debounce search query to optimize API calls
  const debouncedQuery = useDebounce(query, 600);

  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      performSearch(debouncedQuery);
    } else {
      setUsers([]);
      setTotalCount(0);
      setError(null);
    }
  }, [debouncedQuery]);

  const performSearch = async (searchQuery) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await searchUsers(searchQuery);
      setUsers(data.items || []);
      setTotalCount(data.total_count || 0);
    } catch (err) {
      setError(err.message);
      setUsers([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
  };

  const getSortedUsers = () => {
    if (sortBy === 'best-match') {
      return users;
    }
    
    const sorted = [...users].sort((a, b) => {
      if (sortBy === 'followers') {
        return (b.followers || 0) - (a.followers || 0);
      }
      if (sortBy === 'repositories') {
        return (b.public_repos || 0) - (a.public_repos || 0);
      }
      return 0;
    });
    
    return sorted;
  };

  return (
    <div className="page home-page">
      <div className="container">
        <div className="hero">
          <h1 className="hero-title">Find GitHub Users</h1>
          <p className="hero-subtitle">
            Search for GitHub users and explore their profiles and repositories
          </p>
        </div>

        <div className="search-section">
          <SearchBar 
            onSearch={handleSearch} 
            placeholder="Search for GitHub users (e.g., 'torvalds', 'gaearon')..."
          />
          
          {query && totalCount > 0 && (
            <div className="results-header">
              <p className="results-count">
                Found <strong>{totalCount.toLocaleString()}</strong> users
                {totalCount > users.length && ` (showing ${users.length})`}
              </p>
              <div className="sort-controls">
                <label htmlFor="sort">Sort by:</label>
                <select 
                  id="sort"
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="best-match">Best Match</option>
                  <option value="followers">Most Followers</option>
                  <option value="repositories">Most Repositories</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Searching GitHub users...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <h3>⚠️ Error</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && users.length > 0 && (
          <div className="users-grid">
            {getSortedUsers().map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}

        {!loading && !error && query && users.length === 0 && (
          <div className="no-results">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <h3>No users found</h3>
            <p>Try a different search term</p>
          </div>
        )}

        {!query && !loading && (
          <div className="welcome-message">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <h2>Welcome to GitHub User Search</h2>
            <p>Start searching for GitHub users to see their profiles and repositories</p>
            <div className="example-searches">
              <p>Try searching for:</p>
              <div className="search-tags">
                <button onClick={() => handleSearch('torvalds')} className="tag">torvalds</button>
                <button onClick={() => handleSearch('gaearon')} className="tag">gaearon</button>
                <button onClick={() => handleSearch('tj')} className="tag">tj</button>
                <button onClick={() => handleSearch('sindresorhus')} className="tag">sindresorhus</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
