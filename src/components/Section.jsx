import React from 'react';
import './Section.css';

const Section = ({ title, description, backgroundImg, leftBtnText, rightBtnText }) => {
  return (
    <div className="section-wrap" style={{ backgroundImage: `url(${backgroundImg})` }}>
      <div className="item-text">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>

      <div className="buttons">
        <div className="btn-group">
          {leftBtnText && <div className="left-btn">{leftBtnText}</div>}
          {rightBtnText && <div className="right-btn">{rightBtnText}</div>}
        </div>
      </div>
    </div>
  );
};

export default Section;
