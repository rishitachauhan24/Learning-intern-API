import './About.css';

function About() {
  return (
    <div className="page about-page">
      <div className="container">
        <div className="about-content">
          <h1 className="about-title">About This Project</h1>
          
          <section className="about-section">
            <h2>🎯 Project Overview</h2>
            <p>
              This is a modern React application demonstrating REST API integration 
              using the GitHub API. It showcases best practices in API consumption, 
              state management, and user experience optimization.
            </p>
          </section>

          <section className="about-section">
            <h2>✨ Key Features</h2>
            <ul className="features-list">
              <li>
                <strong>Real-time Search:</strong> Search GitHub users with instant results
              </li>
              <li>
                <strong>Debounced Queries:</strong> Optimized API calls using custom debounce hook (600ms delay)
              </li>
              <li>
                <strong>Loading States:</strong> Visual feedback during data fetching operations
              </li>
              <li>
                <strong>Error Handling:</strong> Graceful error messages for API failures and rate limits
              </li>
              <li>
                <strong>Filter & Sort:</strong> Filter repositories by name and sort results
              </li>
              <li>
                <strong>Responsive Design:</strong> Mobile-friendly interface with adaptive layouts
              </li>
              <li>
                <strong>Dynamic Routing:</strong> React Router for seamless navigation
              </li>
            </ul>
          </section>

          <section className="about-section">
            <h2>🛠️ Technologies Used</h2>
            <div className="tech-grid">
              <div className="tech-card">
                <h3>React 18</h3>
                <p>Modern React with hooks and functional components</p>
              </div>
              <div className="tech-card">
                <h3>Axios</h3>
                <p>Promise-based HTTP client for API requests</p>
              </div>
              <div className="tech-card">
                <h3>React Router</h3>
                <p>Client-side routing and navigation</p>
              </div>
              <div className="tech-card">
                <h3>Vite</h3>
                <p>Fast build tool and development server</p>
              </div>
              <div className="tech-card">
                <h3>GitHub API v3</h3>
                <p>RESTful API for accessing GitHub data</p>
              </div>
              <div className="tech-card">
                <h3>Custom Hooks</h3>
                <p>useDebounce for optimizing search queries</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>🔧 Implementation Highlights</h2>
            <div className="implementation-list">
              <div className="implementation-item">
                <h3>API Service Layer</h3>
                <p>
                  Centralized API service using Axios with error handling, 
                  request configuration, and response transformation.
                </p>
              </div>
              <div className="implementation-item">
                <h3>Custom Debounce Hook</h3>
                <p>
                  Reduces API calls by delaying search execution until user 
                  stops typing, improving performance and avoiding rate limits.
                </p>
              </div>
              <div className="implementation-item">
                <h3>Component Architecture</h3>
                <p>
                  Modular, reusable components with clear separation of concerns 
                  and proper state management.
                </p>
              </div>
              <div className="implementation-item">
                <h3>Error Boundaries</h3>
                <p>
                  Comprehensive error handling for network failures, rate limits, 
                  and invalid responses with user-friendly messages.
                </p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>📊 API Information</h2>
            <div className="api-info">
              <p><strong>API:</strong> GitHub REST API v3</p>
              <p><strong>Base URL:</strong> https://api.github.com</p>
              <p><strong>Authentication:</strong> Not required for basic searches</p>
              <p><strong>Rate Limit:</strong> 60 requests/hour (unauthenticated)</p>
              <p><strong>Documentation:</strong> <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">docs.github.com/en/rest</a></p>
            </div>
          </section>

          <section className="about-section">
            <h2>🚀 How to Use</h2>
            <ol className="usage-steps">
              <li>Enter a GitHub username in the search bar</li>
              <li>Results appear automatically as you type (debounced)</li>
              <li>Click on any user card to view their profile</li>
              <li>Explore user statistics, repositories, and links</li>
              <li>Filter repositories by name or description</li>
              <li>Click repository names to view them on GitHub</li>
            </ol>
          </section>

          <section className="about-section">
            <h2>💡 Learning Outcomes</h2>
            <ul className="features-list">
              <li>REST API integration with Axios</li>
              <li>Performance optimization with debouncing</li>
              <li>State management in React</li>
              <li>Error handling and user feedback</li>
              <li>Responsive web design</li>
              <li>React Router navigation</li>
              <li>Modern React patterns and best practices</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default About;
