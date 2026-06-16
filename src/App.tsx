import { useState } from 'react'
import './App.css'

interface GithubProfile {
  login: string;
  id: number;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
}

async function fetchProfile(username: string) : Promise<GithubProfile> {
  const res = await fetch(`https://api.github.com/users/${username}`);
  if (!res.ok) {
    throw new Error(res.status === 404 ? 'Nie ma takiego użytkownika' : 'Błąd API');
  }
  return res.json();
}

function App() {

  const [username, setUsername] = useState("")
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleFetch() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProfile(username);
      setProfile(data);
    } catch (err) {
      setError((err as Error).message);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Github fetcher: </h1>
          <label>Username: </label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <button
          type="button"
          className="submit"
          onClick={handleFetch}
          disabled={!username.trim()}
        >
          Fetch
        </button>
        {loading && <p>Loading</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {profile && (
          <div>
            <img src={profile.avatar_url} width={80} alt="" />
            <h2>{profile.name ?? profile.login}</h2>
            <p>{profile.bio}</p>
            <p>Obserwujący: {profile.followers}</p>
            <p>Public Repos: {profile.public_repos}</p>
          </div>
        )}
      </section>
    </>
  )
}

export default App
