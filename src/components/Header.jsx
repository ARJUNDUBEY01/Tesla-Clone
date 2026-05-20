import React, { useState } from 'react';
import './Header.css';

const menuData = {
  vehicles: {
    items: [
      { name: 'Model S', img: '/model-y.png', links: ['Learn', 'Order'] },
      { name: 'Model 3', img: '/model-3.png', links: ['Learn', 'Order'] },
      { name: 'Model Y', img: '/model-y.png', links: ['Learn', 'Order'] },
      { name: 'Model X', img: '/model-y.png', links: ['Learn', 'Order'] },
      { name: 'Cybertruck', img: '/cybertruck.png', links: ['Learn', 'Order'] },
      { name: 'Inventory', img: '/tesla_inventory.png', links: ['New', 'Pre-Owned'] },
    ],
    aside: ['Current Offers', 'Demo Drive', 'Trade-In', 'Vehicle Safety Report', 'Pre-Owned', 'Trip Planner', 'Features', 'Help Me Choose', 'Compare', 'Safety', 'Fleet', 'Semi', 'Roadster', 'Robotaxi']
  },
  energy: {
    items: [
      { name: 'Solar Panels', img: '/tesla_hero.png', links: ['Learn', 'Order'] },
      { name: 'Solar Roof', img: '/tesla_hero.png', links: ['Learn', 'Order'] },
      { name: 'Powerwall', img: '/tesla_hero.png', links: ['Learn', 'Order'] },
      { name: 'Megapack', img: '/tesla_hero.png', links: ['Learn'] }
    ],
    aside: ['Schedule a Consultation', 'Why Solar', 'Incentives', 'Support', 'Partner with Tesla', 'Commercial', 'Utilities']
  },
  charging: {
    items: [
      { name: 'Charging', img: '/tesla_hero.png', links: ['Learn'] },
      { name: 'Home Charging', img: '/tesla_hero.png', links: ['Learn', 'Shop'] },
      { name: 'Supercharging', img: '/tesla_hero.png', links: ['Learn', 'Find'] },
      { name: 'Wall Connector for Business', img: '/tesla_hero.png', links: ['Learn', 'Order'] },
      { name: 'Supercharger for Business', img: '/tesla_hero.png', links: ['Learn', 'Order'] },
      { name: 'Semi Charging for Business', img: '/tesla_hero.png', links: ['Learn', 'Order'] }
    ],
    aside: ['Help Me Charge', 'Charging Calculator', 'Charging With NACS', 'Supercharger Voting', 'Host a Supercharger']
  },
  discover: {
    groups: [
      {
        title: 'Resources',
        links: ['Demo Drive', 'Insurance', 'Current Offers', 'Learn', 'Video Guides', 'Customer Stories', 'Events', 'Safety']
      },
      {
        title: 'Location Services',
        links: ['Find Us', 'Find a Collision Center', 'Find a Certified Installer']
      },
      {
        title: 'Company',
        links: ['About', 'Careers', 'Investor Relations']
      }
    ]
  },
  shop: {
    items: [
      { name: 'Charging', img: '/tesla_hero.png' },
      { name: 'Vehicle Accessories', img: '/tesla_hero.png' },
      { name: 'Apparel', img: '/tesla_hero.png' },
      { name: 'Lifestyle', img: '/tesla_hero.png' }
    ]
  }
};

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const handleMouseEnter = (menu) => {
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const renderMegamenu = () => {
    if (!activeMenu) return null;

    const data = menuData[activeMenu];
    if (!data) return null;

    if (activeMenu === 'discover') {
      return (
        <div className="megamenu-content discover-layout">
          {data.groups.map((group, idx) => (
            <div key={idx} className="discover-col">
              <h4>{group.title}</h4>
              <ul>
                {group.links.map(link => <li key={link}><a href="#">{link}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="megamenu-content">
        <div className="megamenu-items">
          {data.items.map((item, idx) => (
            <div key={idx} className="megamenu-item">
              <img src={item.img} alt={item.name} />
              <h4>{item.name}</h4>
              {item.links && (
                <div className="item-links">
                  {item.links.map(link => <a href="#" key={link}>{link}</a>)}
                </div>
              )}
            </div>
          ))}
        </div>
        {data.aside && (
          <div className="megamenu-aside">
            <ul>
              {data.aside.map(link => <li key={link}><a href="#">{link}</a></li>)}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <header className={`header ${activeMenu ? 'has-active-menu' : ''}`} onMouseLeave={handleMouseLeave}>
        <div className="header-logo">
          <svg viewBox="0 0 342 35" xmlns="http://www.w3.org/2000/svg"><path d="M0 .1a9.7 9.7 0 0 0 7 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 0 0 7-7H0zm238.6 0h-6.8v34.8H263a9.7 9.7 0 0 0 6-6.8h-30.3V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4v7.1h34.3v-7.1h-24.4v-7.1h23.9c3.2-1 5.9-3.7 7-6.9.1-.4.1-.7.2-1.1v-6h-17zm134.6-6.8v34.8h6.7V7.2h21.9v27.6h6.7V7.2h21.9V0h-57.2zm-189 0h-29.2v34.8h6.8V14.1h15.6V7.1h-15.6V0h22.4v6.8z"></path></svg>
        </div>
        <nav className="header-nav">
          <a href="#vehicles" onMouseEnter={() => handleMouseEnter('vehicles')}>Vehicles</a>
          <a href="#energy" onMouseEnter={() => handleMouseEnter('energy')}>Energy</a>
          <a href="#charging" onMouseEnter={() => handleMouseEnter('charging')}>Charging</a>
          <a href="#discover" onMouseEnter={() => handleMouseEnter('discover')}>Discover</a>
          <a href="#shop" onMouseEnter={() => handleMouseEnter('shop')}>Shop</a>
        </nav>
        <div className="header-right">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>

        {activeMenu && (
          <div className="megamenu-pane">
            {renderMegamenu()}
          </div>
        )}
      </header>
      
      {activeMenu && <div className="megamenu-overlay" onMouseEnter={handleMouseLeave}></div>}
    </>
  );
};

export default Header;
