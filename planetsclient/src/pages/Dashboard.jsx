import React, { useEffect, useState } from 'react';
import API from '../api';
import { useAuth } from '../auth';

const planetImages = {
  Earth: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
  Mars: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/1024px-OSIRIS_Mars_true_color.jpg",
  Jupiter: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg"
};


export default function Dashboard() {
  const [planets, setPlanets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [questions, setQuestions] = useState([]);
  const { username } = useAuth();

  useEffect(() => {
    loadPlanets();
  }, []);

  async function loadPlanets() {
    const r = await API.get('/api/planets');
    setPlanets(r.data);
  }

  async function selectPlanet(p) {
    setSelected(p);
    const r = await API.get(`/api/planets/${p.id}/questions`);
    setQuestions(r.data);
  }

  function logout() {
    window.localStorage.removeItem('username');
    window.location.href = '/';
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: 250, borderRight: '1px solid #ddd', overflowY: 'auto', padding: 10 }}>
        <h3>Planet Forum</h3>
        <div>Signed in as <strong>{username}</strong></div>
        <button onClick={logout}>Logout</button>
        <hr />
        <div>
          {planets.map(p => (
            <div key={p.id} style={{ padding: 8, cursor: 'pointer', background: selected?.id === p.id ? '#efefef' : 'transparent' }} onClick={() => selectPlanet(p)}>{p.name}</div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, padding: 20 }}>
        {!selected && <div>Select a Planet to view its questions</div>}
        {selected && <div>
          <h2>{selected.name}</h2>
          {questions.length === 0 && <div>No questions for this planet yet</div>}
          {questions.map(q => (
            <div key={q.id} style={{ borderBottom: '1px solid #ccc', padding: 10 }}>
              <div style={{ fontWeight: 700 }}>{q.title}</div>
              <div style={{ fontSize: 14, color: '#333' }}>{q.body}</div>
              <div style={{ fontSize: 12, color: '#666' }}>By {q.User?.username} — {new Date(q.createdAt).toLocaleString()}</div>
              {Array.isArray(q.Answers) && q.Answers.length > 0 && (
                <div style={{ marginTop: 10, paddingLeft: 20 }}>
                  <strong>Answers:</strong>
                  {q.Answers.map(a => (
                    <div key={a.id} style={{ marginTop: 6 }}>
                      <div>{a.body}</div>
                      <div style={{ fontSize: 11, color: '#666' }}>
                        By {a.User?.username} — {new Date(a.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {planetImages[selected.name] && (
            <div style={{ textAlign: "center", margin: "20px 0", backgroundColor: "#000000" }}>
              <img
                src={planetImages[selected.name]}
                alt={selected.name}
                style={{ maxWidth: "500px", maxHeight: "500px", objectFit: "contain" }}
              />
            </div>
          )}
        </div>}
      </div>
    </div>
  );
}
