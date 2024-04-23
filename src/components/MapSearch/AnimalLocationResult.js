
import Map from 'react-js-google-maps';
import './index.css'
import { useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import BottomImg from '../PublicPage/BottomImg';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

function AnimalLocationResult() {
    const { state } = useLocation();
    // get animal data from state
    const [locations, setAnimalResult] = useState(state && state.locations || [])
    // process data to this structure
    const positions = locations.map(item => {
        return {
            lat: item.lat,
            lng: item.lon
        }
    })
    // set map center to the first marker
    const center = positions[0]
    // the loading status of map
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: "AIzaSyCOrP7RsVRKe5pKy_IoCSqieAnxTbEPQbQ"
    })

    const [map, setMap] = useState(null)

    // onload event
    const onLoad = useCallback(function callback(map) {
        // Only fit bounds if there are valid positions
        if (positions.length > 0) {
            const bounds = new window.google.maps.LatLngBounds();
            positions.forEach(position => bounds.extend(position));
            map.fitBounds(bounds);
        }

        setMap(map);
    }, [positions]);

    const onUnmount = useCallback(function callback(map) {
        setMap(null)
    }, [])
    return isLoaded ? (
        <div style={{ paddingBottom: '50px' }}>
            <GoogleMap
                center={center}
                zoom={5}
                onLoad={onLoad}
                onUnmount={onUnmount}
                mapContainerClassName='map_container'
            >
                {positions.map((position, index) => (
                    <Marker
                        key={index}
                        position={position}
                    />
                ))}
            </GoogleMap>
            <BottomImg />
        </div>
    ) : <></>
}
export default AnimalLocationResult;


// https://console.cloud.google.com/google/maps-apis/discover/info-windows?project=plasma-datum-420408