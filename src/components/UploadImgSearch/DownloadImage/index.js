import React from 'react';

const DownloadImage = ({ imageUrl, fileName }) => {
  const handleDownload = () => {
    fetch(imageUrl)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      });
  };

  return (
    // <button onClick={handleDownload}>Download Image</button>
    <span style={{ textDecoration: 'underline', cursor: 'pointer',marginLeft:'5px',marginRight:'5px',}} onClick={handleDownload}>
       here 
    </span>
  );
};

export default DownloadImage;
