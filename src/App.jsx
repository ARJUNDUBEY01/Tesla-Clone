import React from 'react';
import Header from './components/Header';
import './Home.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: 'url(/tesla_hero.png)' }}>
        <button className="slider-btn left">{'<'}</button>
        <button className="slider-btn right">{'>'}</button>
        
        <div className="hero-content">
          <h1 className="hero-title">Model Y</h1>
          <div className="hero-subtitle">0% APR Available</div>
        </div>
        
        <div className="hero-buttons">
          <button className="btn btn-primary">Order Now</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>
        
        <div className="slider-dots">
          <div className="dot"></div>
          <div className="dot active"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </section>
      
      {/* Cards Section */}
      <section className="cards-container">
        <div className="card" style={{ backgroundImage: 'url(/model-3.png)' }}>
          <div className="card-top">Sport Sedan</div>
          <div className="card-bottom">
            <h2 className="card-title">Model 3</h2>
            <div className="card-subtitle">Lease From $299/mo</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Order Now</button>
              <button className="btn btn-secondary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>
        
        <div className="card" style={{ backgroundImage: 'url(/model-y.png)' }}>
          <div className="card-top">Midsize SUV</div>
          <div className="card-bottom">
            <h2 className="card-title">Model Y</h2>
            <div className="card-subtitle">Lease From $459/mo</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Order Now</button>
              <button className="btn btn-secondary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>
        
        <div className="card" style={{ backgroundImage: 'url(/cybertruck.png)' }}>
          <div className="card-top">Utility Truck</div>
          <div className="card-bottom">
            <h2 className="card-title" style={{ fontFamily: 'impact' }}>CYBERTRUCK</h2>
            <div className="card-subtitle">Lease From $949/mo</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Order Now</button>
              <button className="btn btn-secondary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Bottom Features Section */}
      <section className="bottom-section">
        <div className="bottom-box">
          <div className="bottom-box-content">
            <h3 className="bottom-box-title">Current Offers</h3>
            <p className="bottom-box-desc">Explore limited-time offers on Tesla vehicles.</p>
            <button className="bottom-box-btn">Learn More</button>
          </div>
          <img src="/tesla_hero.png" alt="Offers" className="bottom-box-img" style={{ width: '200px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
        </div>
        
        <div className="bottom-box">
          <div className="bottom-box-content">
            <h3 className="bottom-box-title">Inventory</h3>
            <p className="bottom-box-desc">Find nearby vehicles available for immediate delivery.</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="bottom-box-btn">New</button>
              <button className="bottom-box-btn">Pre-Owned</button>
            </div>
          </div>
          <img src="/tesla_inventory.png" alt="Inventory" className="bottom-box-img" style={{ width: '200px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
        </div>
      </section>
      
      {/* Map Section */}
      <section className="map-section">
        <img src="/tesla_map.png" alt="Superchargers Map" className="map-img" />
      </section>
      
      {/* Energy Cards Section (added after map as requested) */}
      <section className="cards-container">
        <div className="card" style={{ backgroundImage: 'url(/solar_panels_bg.png)' }}>
          <div className="card-bottom">
            <h2 className="card-title">Solar Panels</h2>
            <div className="card-subtitle" style={{textDecoration: 'none'}}>Power Your Home and Reduce Your Electricity Bill</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Order Now</button>
              <button className="btn btn-secondary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>
        
        <div className="card" style={{ backgroundImage: 'url(/powerwall_bg.png)' }}>
          <div className="card-bottom">
            <h2 className="card-title">Powerwall</h2>
            <div className="card-subtitle" style={{textDecoration: 'none'}}>Keep Your Lights On During Outages</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Order Now</button>
              <button className="btn btn-secondary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>
        
        <div className="card" style={{ backgroundImage: 'url(/megapack_bg.png)' }}>
          <div className="card-bottom">
            <h2 className="card-title">Megapack</h2>
            <div className="card-subtitle" style={{textDecoration: 'none'}}>Massive Batteries for Massive Energy Support</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>

        <div className="card" style={{ backgroundImage: 'url(/solar_roof_bg.png)' }}>
          <div className="card-bottom">
            <h2 className="card-title">Solar Roof</h2>
            <div className="card-subtitle" style={{textDecoration: 'none'}}>Generate Clean Energy With Your Roof</div>
            <div className="card-buttons">
              <button className="btn btn-primary" style={{ width: '160px' }}>Order Now</button>
              <button className="btn btn-secondary" style={{ width: '160px' }}>Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Bottom Bar */}
      <div className="floating-bottom-bar">
        <div className="bottom-bar-action">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"></path></svg>
          <input type="text" placeholder="Ask a Question &quot;What does the Tesla app do?&quot;" readOnly />
          <div className="arrow-up">↑</div>
        </div>
        <div className="bottom-bar-action secondary-action">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle><line x1="12" y1="12" x2="16" y2="12"></line></svg>
          <span>Schedule a Drive Today</span>
        </div>
      </div>

      
      {/* Cookie Banner */}
      <div className="cookie-banner">
        <div className="cookie-text">
          <h4>Help Us Improve Our Website with Cookies</h4>
          <p>We use cookies and process data from your device to analyze website performance, personalize ad content, and improve your experience. Your consent includes data transfers outside of the country you're located. View <span style={{textDecoration:'underline'}}>Cookie Settings</span> for more information.</p>
        </div>
        <div className="cookie-buttons">
          <button className="cookie-btn">Accept</button>
          <button className="cookie-btn">Reject</button>
        </div>
      </div>
    </div>
  );
}

export default App;
