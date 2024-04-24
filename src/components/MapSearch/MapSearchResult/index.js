
import { useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import BottomImg from '../../PublicPage/BottomImg';
import AnimalResultLegend from './AnimalResultLegend';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';


function MapSearchResult() {
	const { state } = useLocation();
	// get animal data from state
	const [locations, setAnimalResult] = useState(state && state.map_result_data || [])
	// process data to this structure
	const positions = []   //structure [[{},{}],[{},{},{}],[{},{}]]
	locations.forEach((item, index) => {
		const tem_position = []
		item.sightings_coords.forEach(combine_data => {
			tem_position.push({
				lat: parseFloat(combine_data.lat),
				lng: parseFloat(combine_data.lon)
			})
		})
		positions.push({
			name:item.common_name,
			locations:tem_position,
			url: item.url,
			color:`rgb(${Math.floor(Math.random() * 86)},${Math.floor(Math.random() * 171)},${Math.floor(Math.random() * 256)})`
			// color:`rgb(249 4 4 1)`
		});
	})
	// set map center to the first marker  
	const center = positions[0].locations[0]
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
			positions[0].locations.forEach(position => bounds.extend(position));
			map.fitBounds(bounds);
		}

		setMap(map);
	}, [positions[0].locations]);

	const onUnmount = useCallback(function callback(map) {
		setMap(null)
	}, [])
	return isLoaded ? (
		<div style={{ paddingBottom: '50px' }}>
			<GoogleMap
				center={center}
				zoom={12}
				onLoad={onLoad}
				onUnmount={onUnmount}
				mapContainerClassName='map_container'
			>
				{positions.map((position, index) => (
					position.locations.map((item,index)=>{
						const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24">
						<path fill="${position.color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
					  </svg>`;
					  const svgIconUrl = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgIcon)}`;

						return <Marker
						key={index}
						position={item}
						animation={window.google.maps.Animation.DROP}
						title={position.name}
						icon={{
							url:svgIconUrl
						}}
					/>
					})
				))}
			</GoogleMap>

			<AnimalResultLegend  animal_map_data = {positions} />

			<BottomImg />
		</div>
	) : <></>
}
export default MapSearchResult;