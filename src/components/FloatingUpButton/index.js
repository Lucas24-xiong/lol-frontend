import React from 'react';
import './index.css'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp} from '@fortawesome/free-solid-svg-icons';

const FloatingButton = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="floating-button" onClick={scrollToTop}>
      <FontAwesomeIcon className='icon' icon={faArrowUp}/> 
    </div>
  );
};

export default FloatingButton;