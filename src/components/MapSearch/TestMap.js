
import Map from 'react-js-google-maps';
import './index.css'
import { useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import BottomImg from '../PublicPage/BottomImg';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

function TestMap() {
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
        googleMapsApiKey: "AIzaSyDnZHCNVuYH8lZSMZtuHzJ4677eUi6AE8w"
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
        <div style={{paddingBottom:'50px'}}>
            <GoogleMap
            center={center}
            zoom={5}
            onLoad={onLoad}
            onUnmount={onUnmount}
            id='map_container'
        >
            {positions.map((position, index) => (
                <Marker
                    key={index}
                    position={position}
                />
            ))}
        </GoogleMap>
        </div>
    ) : <></>
}
export default TestMap;













// // this component is just a simple demo for testing code logical, will changed after get a stability map library
// function TestMap() {
//     const { state } = useLocation();
//     const [locations, setAnimalResult] = useState(state && state.locations || [])
//     const setMarkers = (map) => {
//         console.log(locations)
//         locations.forEach((location) => {
//             location = { lat: location.lat, lng: location.lon }
//             const marker = new window.google.maps.Marker({
//                 position: location,
//                 map: map,
//             });

//             window.google.maps.event.addListener(marker, 'click', function() {
//                 const infoWindow = new window.google.maps.InfoWindow({
//                     content: "have a look"
//                 });
//                 infoWindow.open(map, marker);
//             });
//         });

//     };

//     const mapOptions = {
//         zoom: 5,
//         center: { lat: locations[0].lat, lng: locations[0].lon }
//     };

//     // useEffect(()=>{
//     //     console.log(locations)
//     //     // const new_locations = locations.map(item=>{
//     //     //     return{
//     //     //         lat: item.lat,
//     //     //         lng: item.lon
//     //     //     }
//     //     // })
//     //     setAnimalResult(locations)
//     // },[])

//     return (
//         <>
//             <Map
//                 id="map_container"
//                 apiKey="AIzaSyDnZHCNVuYH8lZSMZtuHzJ4677eUi6AE8w"
//                 mapOptions={mapOptions}
//                 onLoad={setMarkers}
//             />
//             <BottomImg />
//         </>
//     );
// }
// export default TestMap;

