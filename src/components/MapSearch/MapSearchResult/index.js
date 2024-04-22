// import './index.css'
// import { Container, Col, Row, Form, Button } from "react-bootstrap";
// import BottomImg from '../../PublicPage/BottomImg';



import React from 'react';
import { GoogleMap, LoadScript, StandaloneSearchBox } from '@react-google-maps/api';
import { useLocation } from 'react-router-dom';

const containerStyle = {
  width: '80%',
  height: '100vh',
  margin: '20px auto'
};

const center = {
  lat: -34.397,
  lng: 150.644
};

function MapSearchResult() {
  const {state} = useLocation();
  console.log(state.map_result_data)
  const [map, setMap] = React.useState(null);
  const [searchBox, setSearchBox] = React.useState(null);

  const onLoad = React.useCallback(function callback(map) {
    const bounds = new window.google.maps.LatLngBounds();
    map.fitBounds(bounds);
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  const onSearchBoxLoad = React.useCallback(ref => {
    setSearchBox(ref);
  }, []);

  const onPlacesChanged = () => {
    const places = searchBox.getPlaces();
    const bounds = new window.google.maps.LatLngBounds();

    places.forEach(place => {
      if (place.geometry.viewport) {
        bounds.union(place.geometry.viewport);
      } else {
        bounds.extend(place.geometry.location);
      }
    });

    map.fitBounds(bounds);
  };

  return (
    <LoadScript
      googleMapsApiKey="AIzaSyCOrP7RsVRKe5pKy_IoCSqieAnxTbEPQbQ"
      libraries={['places']}
    >
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
      >
        <StandaloneSearchBox
          onLoad={onSearchBoxLoad}
          onPlacesChanged={onPlacesChanged}
        >
          <input
            type="text"
            placeholder="Enter a location"
            style={{
              boxSizing: 'border-box',
              border: '1px solid transparent',
              width: '240px',
              height: '32px',
              marginTop: '27px',
              padding: '0 12px',
              borderRadius: '3px',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
              fontSize: '14px',
              outline: 'none',
              textOverflow: 'ellipses',
              position:'relative'
            }}
          />
        </StandaloneSearchBox>
      </GoogleMap>
    </LoadScript>
  )
}
export default MapSearchResult;