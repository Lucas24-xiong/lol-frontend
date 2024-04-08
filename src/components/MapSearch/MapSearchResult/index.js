import './index.css'
import { Container, Col, Row, Form, Button } from "react-bootstrap";
import BottomImg from '../../PublicPage/BottomImg';
import { useParams } from "react-router-dom"
import { AzureMap, AzureMapsProvider, IAzureMapOptions, AzureMapFeature } from 'react-azure-maps'
import { AuthenticationType } from 'azure-maps-control'
function MapSearchResult() {
    // let { postcode } = useParams();
    // console.log(postcode)

    const option = {
        center: ['-37.9145', '145.1275'],
        zoom: 6,
        view: 'Auto',
        authOptions: {

            authType: AuthenticationType.subscriptionKey,
            subscriptionKey: 'O65Fnmf0AUWEBy41mhRmkV1lB4CZ5x_fhy2s20yPBtQ' // Replace with your Azure Maps key
        }
    };

    const markers = [
        
        {
            position: ['-37.9145', '145.1275'],
            title: "Los Angeles"
        }
    ];



    // O65Fnmf0AUWEBy41mhRmkV1lB4CZ5x_fhy2s20yPBtQ
    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <div style={{ height: '500px', width: "80%", margin:"20px auto" }}>
                            <AzureMapsProvider>
                                <AzureMap options={option} >
                                    {markers.map(marker => (
                                        <AzureMapFeature
                                            key={marker.title}
                                            type="Point"
                                            coordinate={marker.position}
                                            properties={{
                                                title: marker.title
                                            }}
                                        //   options={{
                                        //     iconOptions: {
                                        //       image: 'marker-blue', /
                                        //       
                                        //     }
                                        //   }}
                                        />
                                    ))}
                                </AzureMap>
                            </AzureMapsProvider>

                        </div>
                    </Col>
                </Row>
            </Container>
            <BottomImg />

        </>

    )
}
export default MapSearchResult;