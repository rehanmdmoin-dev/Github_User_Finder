import React, { useState } from "react";
import axios from "axios";

export default function GitHubProfileViewer() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchGitHubData = async () => {
    if (!username) return;

    setLoading(true);
    setError("");
    setUserData(null);
    setRepos([]);

    try {
      const userRes = await axios.get(
        `https://api.github.com/users/${username}`
      );

      const repoRes = await axios.get(
        `https://api.github.com/users/${username}/repos`
      );

      setUserData(userRes.data);
      setRepos(repoRes.data);
    } catch (err) {
      if (err.response?.status === 404) {  
        setError("User not found");
      } else {
        setError("Something is wrong");
      }
    }  {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "auto", background: "#8ed2fc", borderRadius:"20px", }}>
      <h1 style={{color:"black"}}>GitHub Profile Viewer</h1>

      <input
      style={{backgroundColor:"whitesmoke", borderColor:"grey", color:"black"}}
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={fetchGitHubData}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={userData.avatar_url}
            alt="avatar"
            width="120"
            style={{ borderRadius: "50%" }}
          />
          <h3>{userData.name}</h3>
          <p>{userData.bio}</p>
          <p style={{color:"black"}}>
            Followers: {userData.followers} | Following:{" "}
            {userData.following}
          </p>
        </div>
      )}

      {repos.length > 0 && (
        <div>
          <h2 style={{color:"black"}}>Repositories</h2>
          {repos.map((repo) => (
            <div
              key={repo.id}
              style={{
                border: "1px solid #000000ff",
                borderRadius:"20px",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h4 style={{color:"black"}}>{repo.name}</h4>
              <p>{repo.description}</p>
              <p style={{color:"black"}}>
                Stars: {repo.stargazers_count} | Forks: {repo.forks_count}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
