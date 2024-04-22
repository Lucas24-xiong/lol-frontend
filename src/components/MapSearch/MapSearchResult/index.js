
import { useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import BottomImg from '../../PublicPage/BottomImg';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';


function MapSearchResult() {
	const { state } = useLocation();
	// get animal data from state
	const [locations, setAnimalResult] = useState(state && state.map_result_data || [])
	// process data to this structure
	const positions = []
	locations.forEach(item => {
		item.sightings_coords.forEach(combine_data => {
			positions.push({
				name: item.common_name,
				location: {
					lat: parseFloat(combine_data.lat),
					lng: parseFloat(combine_data.lon)
				},
				url: item.url
			})
		})
	})
	// set map center to the first marker
	const center = positions[0].location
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
			positions.forEach(position => bounds.extend(position.location));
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
				zoom={15}
				onLoad={onLoad}
				onUnmount={onUnmount}
				mapContainerClassName='map_container'
			>
				{positions.map((position, index) => (
					<Marker
						key={index}
						position={position.location}
						icon={{
							url: position.url,
							// origin: new window.google.maps.Point(0, 0),
							// anchor: new window.google.maps.Point(35, 70),
							scaledSize: new window.google.maps.Size(50, 50)
						}}
					/>
				))}
			</GoogleMap>
			<BottomImg />
		</div>
	) : <></>
}
export default MapSearchResult;