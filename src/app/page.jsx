"use client";

import { useEffect, useState } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="page-wrapper" style={{ overflow: 'hidden' }}>
      {/* Decorative background blurs */}
      <div className="blur-circle" style={{ top: '-10%', left: '-10%', backgroundColor: 'rgba(255, 105, 180, 0.4)' }}></div>
      <div className="blur-circle" style={{ bottom: '10%', right: '-5%', backgroundColor: 'rgba(138, 43, 226, 0.3)' }}></div>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container animate-fade-in">
          <div className="hero-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.6)', padding: '6px 16px', borderRadius: '30px', marginBottom: '1.5rem', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.8)' }}>
              <span style={{ fontSize: '1.2rem' }}>✨</span>
              <span style={{ fontWeight: '700', color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>Lavanya Lifestyle x DishaNXT</span>
            </div>
            <h1 style={{ fontSize: '5rem', lineHeight: '1', marginBottom: '1.5rem' }}>
              Main <span style={{ color: 'transparent', WebkitTextStroke: '2px var(--accent-color)' }}>Character</span><br/>
              Syndrome.
            </h1>
            <p className="hero-subtitle" style={{ fontSize: '1.25rem', lineHeight: '1.8', marginBottom: '2.5rem', maxWidth: '480px' }}>
              Your ultimate gratitude journal & daily planner. Designed to help you romanticize your life, achieve your goals, and step into your truest potential.
            </p>
            <div className="hero-actions">
              <a href="/catalog" className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>Get Your Copy</a>
              <a href="#about" className="btn-secondary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>Watch Video</a>
            </div>
            
            <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-primary)' }}>10k+</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600' }}>Journals Sold</span>
              </div>
              <div style={{ width: '1px', height: '40px', background: 'var(--border-color)' }}></div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-primary)' }}>4.9/5</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600' }}>Average Rating</span>
              </div>
            </div>
          </div>
          
          <div className="hero-image-wrapper">
            <div className="floating-element float-1" style={{ top: '20%', right: '-10%', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)' }}>
              <span style={{ fontSize: '1.5rem' }}>🎯</span> Goal Setting
            </div>
            <div className="floating-element float-2" style={{ bottom: '15%', left: '-10%', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)' }}>
              <span style={{ fontSize: '1.5rem' }}>💖</span> Gratitude Prompts
            </div>
            {/* Using a highly aesthetic Unsplash image representing a gratitude journal */}
            <div className="image-frame glass" style={{ padding: '15px', borderRadius: '40px', transform: 'rotate(2deg)', transition: 'transform 0.5s' }}>
              <img 
                src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800" 
                alt="Main Character Syndrome Journal" 
                style={{ width: '100%', height: '550px', objectFit: 'cover', borderRadius: '25px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlight */}
      <section id="featured" className="featured-section glass" style={{ margin: '0 auto 6rem', maxWidth: '1200px', padding: '5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-10%', top: '-20%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,105,180,0.2) 0%, rgba(255,255,255,0) 70%)' }}></div>
        <div className="container" style={{ display: 'flex', gap: '4rem', alignItems: 'center' }}>
          <div style={{ flex: '1' }}>
            <img 
              src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800" 
              alt="Inside the journal" 
              style={{ width: '100%', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', transform: 'rotate(-3deg)' }}
            />
          </div>
          <div style={{ flex: '1' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, var(--text-primary), var(--accent-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              More Than Just Pages.
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8' }}>
              Co-created with Disha Publication, this hardbound A5 planner features 200 pages of pure aesthetic motivation. It's packed with gratitude prompts, vision boards, habit trackers, and daily affirmations to help you prioritize self-love and productivity.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: '600' }}><span style={{ color: 'var(--accent-color)' }}>✓</span> Premium Hardbound Cover</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: '600' }}><span style={{ color: 'var(--accent-color)' }}>✓</span> 200 Undated Pages</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: '600' }}><span style={{ color: 'var(--accent-color)' }}>✓</span> Manifestation & Goal Setting Tools</li>
            </ul>
            <button className="btn-primary" style={{ padding: '1rem 2.5rem' }}>Shop on DishaNXT</button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '4rem 0 8rem' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3.5rem' }}>The <span style={{ color: 'var(--accent-color)' }}>Aesthetic</span></h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>A sneak peek into your new daily ritual.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {[
              "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1455390582262-044cdead27d8?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600"
            ].map((url, i) => (
              <div key={i} className="gallery-card glass" style={{ padding: '10px', borderRadius: '25px', transition: 'transform 0.4s', cursor: 'pointer' }}>
                <img src={url} alt={`Gallery ${i}`} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '15px' }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
