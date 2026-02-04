import React from 'react';
import PropTypes from 'prop-types';
import './TextComponent.css';

const TextComponent = ({ header, options, text }) => {
  return (
    <div className="text-component">
      <div className="text-component-header">
        <h2>{header}</h2>
      </div>
      
      <div className="text-component-content">
        {options && options.length > 0 && (
          <ul className="text-component-list">
            {options.map((item, index) => (
              <li key={index} className="text-component-list-item">
                {item}
              </li>
            ))}
          </ul>
        )}
        
        <div className="text-component-description">
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
};

TextComponent.propTypes = {
  header: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string),
  text: PropTypes.string.isRequired
};

export default TextComponent;
