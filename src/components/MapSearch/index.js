import './index.css'
import { Container, Col, Row, Form, Button, Alert } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import { useState, useCallback } from "react"
import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import suburbNameData from '../../assets/data/suburb_name.json'
import axios from "axios";
import BackButton from '../PublicPage/BackButton.js';

function MapSearch() {
    const [alertMessage, setAlertMessage] = useState("")
    const [searchTerm, setSearchTerm] = useState('');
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
                // alert(err)
                console.log(err);
                setAlertMessage(err || 'An error occurred. Please try again.');
            })
    }

    const suburbEntereHandler = (e) => {
        if (e.code === "Enter") {
            let suburb_name = document.querySelector('.suburb_name input').value.trim()
            handleOnSelect(suburb_name)
        }
    }

    // Handle alert dismissal
    const handleAlertDismiss = () => {
        setAlertMessage(""); // Clear the alert message when dismissed
    };

    const handleOnSearch = (input) => {
        setSearchTerm(input);
        if (input === '') {
            setAlertMessage(''); // Clear the error when the input is empty
        }
    };

    return (
        <>
            <BackButton />
            <Container id="map_search_container">
                <Row >
                    <Col>
                        <div id="map_top_text">
                            <img src="/asset/layout_img/map_search.png" />
                            <div>
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    Unlock the hidden treasures of nature in your suburb!
                                    <br />
                                </span>
                                Simply share your location to discover the unique fauna waiting to be found in your area.
                            </div>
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
                                onSearch={handleOnSearch}
                                placeholder="Enter suburb name"
                                className='suburb_name'
                                showIcon={false}

                            />
                            <Button variant="light" id="map_btn_wrap" onClick={suburbClickHandler}>
                                <span id="map_icon_wrap">
                                    <FontAwesomeIcon icon={faArrowRight} shake />
                                </span>
                            </Button>
                            {alertMessage && ( // Ensure the alert is displayed when alertMessage has content
                                <Alert
                                    dismissible
                                    variant="danger"
                                    onClose={handleAlertDismiss} // Dismiss the alert on user action
                                    style={{ top: '-45px' }} // Optional styling for better visibility
                                >
                                    {alertMessage}
                                </Alert>
                            )}
                        </div>

                    </Col>

                </Row>
            </Container>
            {/* <BottomImg /> */}
        </>
    )
}
export default MapSearch;