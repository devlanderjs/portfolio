import { useState } from 'react';

const projects = [
  { title: 'React CORS demo', platform: 'Web', description: 'Trace a request from a React frontend to a Node API.', stack: 'React / Express' },
  { title: 'Offline field notes', platform: 'Mobile', description: 'Keep field notes on a phone, even without a connection.', stack: 'React Native / Expo' },
];

export default function App() {
  const [platform, setPlatform] = useState('All');
  const visible = projects.filter((p) => platform === 'All' || p.platform === platform);

  return (
    <main>
      <header><span className="brand"><b aria-hidden="true">D/</b> Devlander</span><span className="eyebrow">Portfolio demo</span></header>
      <h1>Project shelf<span>.</span></h1>
      <p className="intro">A small collection of web and mobile sample projects.</p>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter projects by platform">
          {['All', 'Web', 'Mobile'].map((name) => (
            <button key={name} aria-pressed={platform === name} onClick={() => setPlatform(name)}>{name}</button>
          ))}
        </div>
        <span className="count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</span>
      </div>
      <ul className="projects">
        {visible.map((p) => (
          <li key={p.title}>
            <span className="eyebrow">{p.platform}</span>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <small>{p.stack}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}
