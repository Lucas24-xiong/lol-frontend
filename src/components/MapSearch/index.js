import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { Container, Col, Row, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import { useState, useCallback } from "react"
import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import suburbNameData from '../../assets/data/suburb_name.json'
import axios from "axios";
function MapSearch() {
    let navigate = useNavigate();
    // suburb name input 
    const suburbClickHandler = (event) => {
        let suburb_name = document.querySelector('.suburb_name input').value.trim()
        handleOnSelect(suburb_name)
    }


    // search by name function
    const handleOnSelect = (item) => {
        axios.get('https://9pzcjz9ba1.execute-api.ap-southeast-2.amazonaws.com/default/mapSearch', {
            params: {
                suburb: item.name || item
            }
        })
            .then(response => {
                if (response.data.message) throw response.data.message
                navigate('/map-search-result', { state: { map_result_data: response.data } })
            })
            .catch(err => {
                alert(err)
            })
    }

    const suburbEntereHandler = (e) => {
        if (e.code === "Enter") {
            let suburb_name = document.querySelector('.suburb_name input').value.trim()
            handleOnSelect(suburb_name)
        }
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
                        <div id="postcode_wrap" onKeyUp={suburbEntereHandler}>
                            {/* <Form.Control size="sm" id="suburb_input" placeholder="Enter suburb name" /> */}
                            <ReactSearchAutocomplete
                                items={suburbNameData}
                                onSelect={handleOnSelect}
                                placeholder="Enter suburb name"
                                className='suburb_name'
                                showIcon={false}

                            />
                            <Button variant="light" id="map_btn_wrap" onClick={suburbClickHandler}>
                                <span id="map_icon_wrap">
                                    <FontAwesomeIcon icon={faArrowRight} shake />
                                </span>
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
            <BottomImg />
        </>
    )
}
export default MapSearch;