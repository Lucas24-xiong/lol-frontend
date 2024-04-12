import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudArrowDown } from '@fortawesome/free-solid-svg-icons';
import { Button } from 'react-bootstrap'

const DownloadImage = ({ imageUrl, fileName }) => {
  // download image handler
  const handleDownload = () => {
    // fetch action
    fetch(imageUrl)
      .then((response) => response.blob())  
      .then((blob) => {
        const url = window.URL.createObjectURL(new Blob([blob])); // transfer data to blob type
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      });
  };

  return (
    <Button onClick={handleDownload} variant="light">
      Sample&nbsp;
      <FontAwesomeIcon icon={faCloudArrowDown} shake />
      &nbsp;image
    </Button>
  );
};

export default DownloadImage;
