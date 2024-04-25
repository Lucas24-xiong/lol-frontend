
import { useLocation } from 'react-router-dom';
import { useState, useCallback } from 'react';
import BottomImg from '../../PublicPage/BottomImg';
import AnimalResultLegend from './AnimalResultLegend';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { Container, Row } from 'react-bootstrap';


function MapSearchResult() {
	const [zoomScale, setZoomScale] = useState(11)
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
			name: item.common_name,
			locations: tem_position,
			url: item.url,
			color: `rgb(${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)})` // create random color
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

	const onIdle = useCallback(function callback(map) {
		setZoomScale(12);  // reset zoom scale
	}, []);

	// when map is gona be unmount
	const onUnmount = useCallback(function callback(map) {
		setMap(null)
	}, [])
	return isLoaded ? (
		<Container>
			<Row>
				<div style={{ paddingBottom: '50px' }}>
					<GoogleMap
						center={center}
						zoom={zoomScale}
						onLoad={onLoad}
						onIdle={onIdle}
						onUnmount={onUnmount}
						mapContainerClassName='map_container'
					>
						{positions.map((position, index) => (
							position.locations.map((item, index) => {
								// custome map marker
								const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24">
													<path fill="${position.color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
												</svg>`;
								// create a url for svg because icon.url just accept url >>>>>>>>>reference from google
								const svgIconUrl = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgIcon)}`; 
								return <Marker
									key={index}
									position={item}
									animation={window.google.maps.Animation.DROP}
									title={position.name}
									icon={{
										url: svgIconUrl
									}}
								/>
							})
						))}
					</GoogleMap>

					<AnimalResultLegend animal_map_data={positions} />

					{/* <BottomImg /> */}
				</div>
			</Row>
		</Container>
	) : <></>
}
export default MapSearchResult;