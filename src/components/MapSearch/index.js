import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { Container, Col, Row, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import {useState, useCallback} from "react"

import { GoogleMap, LoadScript, StandaloneSearchBox } from '@react-google-maps/api';
function MapSearch() {
    let navigate = useNavigate();
    // suburb name input 
    const suburbClickHandler = (event) => {
        let suburb = document.getElementById('suburb_input').value.trim()
        // vadilation of suburb name
        if (!/^[a-zA-Z]+$/.test(suburb)) {
            alert("Please input suburb name")
            return;
        }
        navigate(`/map-search-result?suburb=${suburb}`)
    }
    const suburbEntereHandler = (e) => {
        if (e.key == "Enter") {
            suburbClickHandler();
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
                    <Col md={{ span: 5, offset: 2 }} sm={{ span: 6, offset: 2 }} xs={{ span: 7, offset: 2 }} lg={{ span: 4, offset: 2 }}>
                        <div id="postcode_wrap">
                            <Form.Group onKeyUp={suburbEntereHandler}>
                                <Form.Control size="sm" id="suburb_input" placeholder="Enter suburb name" />
                                <Button variant="light" id="map_btn_wrap" onClick={suburbClickHandler}>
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