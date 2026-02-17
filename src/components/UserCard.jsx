import { Link } from 'react-router-dom';
import './UserCard.css';

function UserCard({ user }) {
  return (
    <Link to={`/user/${user.login}`} className="user-card">
      <img
        src={user.avatar_url}
        alt={user.login}
        className="user-avatar"
      />
      <div className="user-info">
        <h3 className="user-login">{user.login}</h3>
        <p className="user-type">{user.type}</p>
        {user.score && (
          <div className="user-score">
            <span>Score: {user.score.toFixed(2)}</span>
          </div>
        )}
      </div>
      <div className="view-profile">
        View Profile →
      </div>
    </Link>
  );
}

export default UserCard;
