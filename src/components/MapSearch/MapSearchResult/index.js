
import { useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import BottomImg from '../../PublicPage/BottomImg';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';


function MapSearchResult() {
	const { state } = useLocation();
	// get animal data from state
	const [locations, setAnimalResult] = useState(state && state.map_result_data || [])
	// process data to this structure
	const positions = []   //structure [[{},{}],[{},{},{}],[{},{}]]
	let color_generator = Math.floor(Math.random() * 256)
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
			color:`rgb(255,${Math.min((color_generator + 10 * index), 30)},0)`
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
		console.log(positions)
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
				zoom={15}
				onLoad={onLoad}
				onUnmount={onUnmount}
				mapContainerClassName='map_container'
			>
				{positions.map((position, index) => (
					position.locations.map((item,index)=>{
						return <Marker
						key={index}
						position={item}
						animation={window.google.maps.Animation.DROP}
						icon={{
							url:'/asset/marker.svg',
							color:"red"
						}}
					/>
					})
				))}
			</GoogleMap>
			<BottomImg />
		</div>
	) : <></>
}
export default MapSearchResult;