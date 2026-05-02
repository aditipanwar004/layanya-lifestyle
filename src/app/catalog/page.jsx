"use client";
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

const products = [
  { id: 1, name: 'Main Character Syndrome', fullName: 'Main Character Syndrome  Gratitude Journal & Daily Planner', desc: 'The original gratitude journal & daily planner for teen girls. 200 pages of self-love, manifestation & motivation.', price: '559.00', originalPrice: '799.00', discount: '-30%', image: 'https://dishapublication.com/cdn/shop/files/9789371864992_2.jpg?v=1763382074&width=500', hoverImage: 'https://dishapublication.com/cdn/shop/files/9371864990-1-1777357025885.jpg?v=1777357045&width=500', category: 'journals', badge: 'Best Seller', link: 'https://dishapublication.com/collections/journals/products/main-character-syndrome-a-gratitude-journal-daily-planner-for-teen-girls-self-love-productivity-mindset-self-discovery-manifestation-motivation-hardbound-undated-a5-journal-200-pages', tags: ['Gratitude', 'Manifestation'] },
  { id: 2, name: 'Wellness Journal', fullName: 'Unfollow the Rules  Wellness Journal & Daily Planner', desc: 'Improve mental health and self-care. 216 pages of mindset, self-discovery, and daily reflections.', price: '559.00', originalPrice: '799.00', discount: '-30%', image: 'https://dishapublication.com/cdn/shop/files/9789371863308_1.jpg?v=1763382518&width=500', hoverImage: 'https://dishapublication.com/cdn/shop/files/9371863307-1-1777356948030.jpg?v=1777356974&width=500', category: 'journals', badge: 'New', link: 'https://dishapublication.com/collections/journals/products/unfollow-the-rules-a-wellness-journal-daily-planner-to-improve-mental-health-and-self-care-mindset-self-discovery-self-esteem-gratitude-motivation-hardbound-undated-a5-journal-216-pages', tags: ['Wellness', 'Mindfulness'] },
  { id: 3, name: 'Daily Planner', fullName: 'Disha NXT Daily Planner Diary', desc: 'Undated 5-month A5 hardbound planner. Weekly & monthly sections, habit tracker, 220 pages.', price: '349.00', originalPrice: '899.00', discount: '-61%', image: 'https://dishapublication.com/cdn/shop/files/71FbisQY7QL._SL1500_4b3a93c7-3b10-443a-aa2e-4bc7796f987f.jpg?v=1776539077&width=500', hoverImage: 'https://dishapublication.com/cdn/shop/files/512sJj0Q0tL.jpg?v=1777025543&width=500', category: 'planners', badge: '61% Off', link: 'https://dishapublication.com/collections/journals/products/quiet-space-daily-planner-220-pages-5-months-undated-a5-hardbound-journal-organize-prioritize-and-track-your-progress-undated-for-flexibility-optimizes-productivity-wellness-with-habit-tracker-a5-hardcover', tags: ['Productivity', 'Planning'] },
  { id: 4, name: 'Gratitude Journal', fullName: 'Gratitude Journal by Disha NXT', desc: '204 pages, 4 months undated. Happiness meter, habit tracker, positive activity planner & daily reflections.', price: '249.00', originalPrice: '899.00', discount: '-72%', image: 'https://dishapublication.com/cdn/shop/files/71FxbmRjr6L._SL1500.jpg?v=1776539097&width=500', hoverImage: 'https://dishapublication.com/cdn/shop/files/61mMCDrGyHL._SL1500.jpg?v=1777025827&width=500', category: 'journals', badge: '72% Off', link: 'https://dishapublication.com/collections/journals/products/quiet-space-gratitude-journal-204-pages-4-months-undated-a5-hardbound-journal-feel-grateful-say-thank-you-with-pay-it-forward-happiness-meter-habit-tracker-positive-activity-planner-weekly-planner-daily-reflections', tags: ['Gratitude', 'Reflection'] },
  { id: 5, name: 'Wellness + MCS Bundle', fullName: 'Combo  Wellness Journal + Main Character Planner Duo', desc: 'The ultimate duo. Wellness Journal + Main Character Planner together at an unbeatable price.', price: '808.00', originalPrice: '1,698.00', discount: '-52%', image: 'https://dishapublication.com/cdn/shop/files/COmboplanner3.jpg?v=1765878345&width=500', hoverImage: 'https://dishapublication.com/cdn/shop/files/COmboplanner3.jpg?v=1765878345&width=500', category: 'bundles', badge: 'Bundle Deal', link: 'https://dishapublication.com/collections/journals/products/combo-offer-disha-nxt-wellness-journal-main-character-planner-duo', tags: ['Bundle', 'Best Value'] },
  { id: 6, name: 'Planner + MCS Bundle', fullName: 'Combo  Daily Planner + Main Character Gratitude Journal', desc: 'Plan your days and manifest your dreams. The perfect productivity + gratitude combo.', price: '808.00', originalPrice: '1,698.00', discount: '-52%', image: 'https://dishapublication.com/cdn/shop/files/COmboplanner.jpg?v=1765876800&width=500', hoverImage: 'https://dishapublication.com/cdn/shop/files/COmboplanner.jpg?v=1765876800&width=500', category: 'bundles', badge: 'Bundle Deal', link: 'https://dishapublication.com/collections/journals/products/combo-offer-disha-nxt-daily-planner-main-character-gratitude-journal', tags: ['Bundle', 'Productivity'] },
];

const filters = [
  { label: 'All', value: 'all' },
  { label: ' Journals', value: 'journals' },
  { label: ' Planners', value: 'planners' },
  { label: ' Bundles', value: 'bundles' },
];

export default function Catalog() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const { addToCart } = useCart();

  const filtered = activeFilter === 'all' ? products : products.filter(p => p.category === activeFilter);

  const handleAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="page-wrapper catalog-page">
      <div className="blur-circle" style={{ top: '10%', right: '-15%', backgroundColor: 'rgba(255,105,180,0.25)' }} />
      <div className="blur-circle" style={{ bottom: '20%', left: '-10%', backgroundColor: 'rgba(138,43,226,0.15)' }} />
      <div className="container" style={{ paddingBottom: '6rem' }}>
        <div className="catalog-header animate-fade-in">
          <div className="catalog-badge"> Lavanya Lifestyle x DishaNXT</div>
          <h1 className="catalog-title">Shop Your Era</h1>
          <p className="catalog-subtitle">Curated by Lavanya Lifestyle. Brought to life by Disha Publication.<br/>Grab the tools you need for your manifestation journey.</p>
        </div>
        <div className="filter-bar">
          {filters.map(f => (
            <button key={f.value} className={`filter-btn ${activeFilter === f.value ? 'active' : ''}`} onClick={() => setActiveFilter(f.value)}>
              {f.label}
              <span className="filter-count">{f.value === 'all' ? products.length : products.filter(p => p.category === f.value).length}</span>
            </button>
          ))}
        </div>
        <div className="products-grid">
          {filtered.map((product, idx) => (
            <div key={product.id} className="product-card animate-fade-in" style={{ animationDelay: `${idx * 0.08}s` }} onMouseEnter={() => setHoveredId(product.id)} onMouseLeave={() => setHoveredId(null)}>
              <div className="product-img-wrap">
                {product.badge && <div className="product-badge">{product.badge}</div>}
                {product.discount && <div className="product-discount">{product.discount}</div>}
                <img src={hoveredId === product.id ? product.hoverImage : product.image} alt={product.name} className="product-img" />
                <div className="product-img-overlay">
                  <a href={product.link} target="_blank" rel="noopener noreferrer" className="quick-view-btn">View on DishaNXT </a>
                </div>
              </div>
              <div className="product-info">
                <div className="product-tags">{product.tags.map(tag => <span key={tag} className="product-tag">{tag}</span>)}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <div className="product-footer">
                  <div className="product-pricing">
                    <span className="product-price">{product.price}</span>
                    {product.originalPrice && <span className="product-original-price">{product.originalPrice}</span>}
                  </div>
                  <button className={`add-btn ${addedId === product.id ? 'added' : ''}`} onClick={() => handleAdd(product)}>
                    {addedId === product.id ? ' Added' : 'Add +'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}