import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const flowers = ['✿', '❀', '✽', '❁', '✾'];
function App() {
  const [opened, setOpened] = useState(false);
  const [burst, setBurst] = useState(false);

  const celebrate = () => {
    setOpened(true);
    setBurst(true);
    window.setTimeout(() => setBurst(false), 1800);
  };

  return (
    <div className="page">
      <div className="wash" aria-hidden="true" />
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{
            left: `${(i * 37 + 7) % 100}%`,
            animationDelay: `${(i % 9) * -1.7}s`,
            animationDuration: `${12 + (i % 6) * 2}s`,
            fontSize: `${14 + (i % 4) * 7}px`,
            opacity: 0.28 + (i % 4) * 0.1
          }}>{flowers[i % flowers.length]}</span>
        ))}
      </div>

      <header className="topbar">
        <a className="brand" href="#" aria-label="For Harneet">
          <span className="brand-flower">❀</span>
          <span>A LITTLE NOTE</span>
        </a>
        <span className="top-tag">MADE WITH ♡ FOR YOU</span>
      </header>

      <main>
        <section className="thankyou-card">
          <div className="tiny-label"><i /> SOMETHING I WANTED YOU TO KNOW <i /></div>
          <div className="flower-art" aria-hidden="true">
            <span className="flower f1">✿</span><span className="flower f2">❀</span>
            <span className="flower f3">✽</span><span className="flower f4">❁</span>
            <span className="stem s1" /><span className="stem s2" />
          </div>
          <h1>THANK<br className="mobile-break" /> YOU<span className="name-dot">,</span><br />
            <span className="name">Harneet</span><span className="heart">♡</span>
          </h1>
          <p className="intro">For being such a <em>sweet</em> friend.</p>
          <div className="rule"><span>✦</span></div>
          <p className="quote">Having a friend like you<br />is worth <em>more than any currency.</em></p>
          <p className="support">Some things can’t be counted, bought, or exchanged.<br className="desktop-break" />
            Your kindness and friendship are one of them.</p>
          <button className="reveal-button" onClick={celebrate}>
            {opened ? 'A little reminder for you ♡' : 'Open your little note'} <span>↗</span>
          </button>
          {opened && (
            <div className="hidden-note" role="status">
              <span className="note-heart">♥</span>
              <p>Thank you for making ordinary days feel a little brighter. I hope you know how appreciated you are, Harneet. Keep being you. ♡</p>
              <small>— from a grateful friend</small>
            </div>
          )}
        </section>
        <p className="footer-note">A friendship this lovely deserves its own little page <span>✿</span></p>
      </main>

      {burst && <div className="burst" aria-hidden="true">{Array.from({length:24},(_,i)=><b key={i} style={{'--i':i}}>{flowers[i%5]}</b>)}</div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
