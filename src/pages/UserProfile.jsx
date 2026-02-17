import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserDetails, getUserRepos } from '../services/githubApi';
import './UserProfile.css';

function UserProfile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [repoFilter, setRepoFilter] = useState('');
  const [sortBy, setSortBy] = useState('updated');

  useEffect(() => {
    fetchUserData();
  }, [username]);

  const fetchUserData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [userData, reposData] = await Promise.all([
        getUserDetails(username),
        getUserRepos(username, sortBy),
      ]);
      
      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredRepos = () => {
    if (!repoFilter) return repos;
    
    return repos.filter(repo =>
      repo.name.toLowerCase().includes(repoFilter.toLowerCase()) ||
      (repo.description && repo.description.toLowerCase().includes(repoFilter.toLowerCase()))
    );
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading user profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="container">
          <div className="error">
            <h3>⚠️ Error</h3>
            <p>{error}</p>
            <Link to="/" className="back-link">← Back to Search</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const filteredRepos = getFilteredRepos();

  return (
    <div className="page user-profile-page">
      <div className="container">
        <Link to="/" className="back-link">← Back to Search</Link>
        
        <div className="profile-header">
          <img src={user.avatar_url} alt={user.login} className="profile-avatar" />
          <div className="profile-info">
            <h1 className="profile-name">{user.name || user.login}</h1>
            <p className="profile-username">@{user.login}</p>
            {user.bio && <p className="profile-bio">{user.bio}</p>}
            
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-value">{user.followers?.toLocaleString() || 0}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat">
                <span className="stat-value">{user.following?.toLocaleString() || 0}</span>
                <span className="stat-label">Following</span>
              </div>
              <div className="stat">
                <span className="stat-value">{user.public_repos?.toLocaleString() || 0}</span>
                <span className="stat-label">Repositories</span>
              </div>
            </div>

            <div className="profile-links">
              {user.blog && (
                <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="profile-link">
                  🌐 {user.blog}
                </a>
              )}
              {user.location && (
                <span className="profile-link">📍 {user.location}</span>
              )}
              {user.company && (
                <span className="profile-link">🏢 {user.company}</span>
              )}
              {user.twitter_username && (
                <a href={`https://twitter.com/${user.twitter_username}`} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="profile-link">
                  🐦 @{user.twitter_username}
                </a>
              )}
            </div>

            <a 
              href={user.html_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="github-button"
            >
              View on GitHub →
            </a>
          </div>
        </div>

        <div className="repos-section">
          <div className="repos-header">
            <h2>Repositories ({user.public_repos})</h2>
            <div className="repo-controls">
              <input
                type="text"
                placeholder="Filter repositories..."
                value={repoFilter}
                onChange={(e) => setRepoFilter(e.target.value)}
                className="repo-filter-input"
              />
            </div>
          </div>

          {filteredRepos.length === 0 && repoFilter && (
            <p className="no-repos">No repositories match your filter</p>
          )}

          <div className="repos-grid">
            {filteredRepos.map((repo) => (
              <div key={repo.id} className="repo-card">
                <div className="repo-header">
                  <a 
                    href={repo.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="repo-name"
                  >
                    {repo.name}
                  </a>
                  <span className="repo-visibility">{repo.private ? 'Private' : 'Public'}</span>
                </div>
                
                {repo.description && (
                  <p className="repo-description">{repo.description}</p>
                )}
                
                <div className="repo-meta">
                  {repo.language && (
                    <span className="repo-language">
                      <span className="language-dot"></span>
                      {repo.language}
                    </span>
                  )}
                  <span className="repo-stat">⭐ {repo.stargazers_count}</span>
                  <span className="repo-stat">🔱 {repo.forks_count}</span>
                  {repo.license && (
                    <span className="repo-stat">📄 {repo.license.spdx_id}</span>
                  )}
                </div>
                
                <div className="repo-footer">
                  <span className="repo-updated">
                    Updated {new Date(repo.updated_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
