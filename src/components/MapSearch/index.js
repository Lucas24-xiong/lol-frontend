import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { Container, Col, Row, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
function MapSearch() {
    let navigate = useNavigate();
    // postcode input 
    const postcodeClickHandler = (event) => {
        let postcode = document.getElementById('postcode_input').value
        // vadilation of postcode
        if(!/^\d{3,4}$/.test(postcode)){
            alert("Please input 3~4 digital postcode")
            return;
        }
        navigate(`/map-search-result/${postcode}`)
    }
    const postcodEntereHandler = (e) =>{
        if(e.key == "Enter"){
            postcodeClickHandler();
        }
        return
    }

    return (
        <>
            <Container id="map_search_container">
                <Row >
                    <Col>
                        <div id="map_top_text">
                            <img src="/asset/layout_img/map_search.jpg" />
                        </div>
                    </Col>
                </Row>
                <Row id="mid_postcode" >
                    <Col md={{ span: 5, offset: 2}} sm={{ span: 6, offset: 2 }} xs={{ span: 7, offset: 2 }} lg={{ span: 4, offset: 2 }}>
                        <div id="postcode_wrap">
                            <Form.Group onKeyUp={postcodEntereHandler}>
                                <Form.Control size="sm" id="postcode_input"  placeholder="input 3~4 digits postcode number" />
                                <Button variant="light" id="map_btn_wrap" onClick={postcodeClickHandler}>
                                    <span id="map_icon_wrap">
                                        <FontAwesomeIcon icon={faArrowRight} shake />
                                    </span>
                                </Button>
                            </Form.Group>
                        </div>
                    </Col>
                </Row>
            </Container>
            <BottomImg />
        </>
    )
}
export default MapSearch;