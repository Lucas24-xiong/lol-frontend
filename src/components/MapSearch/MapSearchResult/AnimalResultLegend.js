import { Container, Col, Row } from "react-bootstrap";
import './index.css'
import { useLocation } from 'react-router-dom';

function AnimalResultLegend(props) {
    const {animal_map_data} = props
    console.log(animal_map_data)
    return (
        <>
            <Container id="map_search_mid_text">
                <Row>
                    <Col>
                        <div>
                            <img src="/asset/layout_img/map_search_result_middle.png" style={{width:'100%'}} />
                        </div>
                    </Col>
                </Row>
                <Row>

                </Row>
            </Container>
        </>
    )
}
export default AnimalResultLegend;