import { useNavigate } from 'react-router-dom';

export default function FetchPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login'); 
    window.location.reload();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Fetch Page</h1>
      <p>This is your protected content!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
