import { Container, Row, Col, Alert, Button} from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import animalNameData from '../../assets/data/animal_names.json'
import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import BackButton from "../PublicPage/BackButton.js"

function AnimalAttack() {
    const [alertMessage, setAlertMessage] = useState("")
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    // search by name function when select recommendation name
    const handleOnSelect = (item) => {
        axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName', {
            params: {
                name: item.name || item
            }
        })
            .then(response => {
                if(response.data.message) throw response.data.message
                // returns common name and image url
                console.log(response.data.length);

                // check if more than one animal
                if (response.data.length > 1) {
                    navigate('/name-search-result', { state: { animals_result: response.data}})
                } else {
                    navigate('/safety-info', {state:{animals_result: response.data[0]['common_name']}})
                }
                
            })
            .catch(err => {
                // alert(err)
                // console.log(err);
                // setAlertMessage(err || 'An error occurred. Please try again.');
                if(err == 'No matches found'){
                    setAlertMessage(err)
                }else{
                    setAlertMessage(err.response.data.message)
                }
            })
    }

    // handle enter event
    const handleOnEnter = (e) => {
        if(e.code === "Enter"){
            let animal_name = document.querySelector('.animal_attack input').value.trim()
            handleOnSelect(animal_name)  // transmit item
        }
    }

    // handle when click on arrow
    const animalClickHandler = (event) => {
        let animal_name = document.querySelector('.animal_attack input').value.trim()
            handleOnSelect(animal_name)  // transmit item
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
            <Container id="img_search_container">
                <Row >
                    <Col>
                        <div className="top_text">
                            <img alt="" src="/asset/layout_img/top_text_container.png" />
                            <div style={{color: '#2B2038'}}>
                                Please share the name of the animal that might have attacked you.
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row id="mid_upload">
                    <Col md={{ span: 5, offset: 2 }} sm={{ span: 7, offset: 0 }} xs={{ span: 7, offset: 0 }} lg={{ span: 4, offset: 3 }}>
                        <div style={{marginTop: '150px'}} onKeyUp={(e) => handleOnEnter(e)}>
                            {/* reference from react-search-autocomplete */}
                            <ReactSearchAutocomplete
                                items={animalNameData}
                                onSelect={handleOnSelect}
                                onSearch={handleOnSearch}
                                placeholder="Search for animals"
                                className='animal_attack'
                                showIcon={false}
                            />
                            <Button variant="light" id="attack_btn_wrap" onClick={animalClickHandler}>
                                <span id="map_icon_wrap">
                                    <FontAwesomeIcon icon={faArrowRight}/>
                                </span>
                            </Button>
                        </div>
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
                    </Col>
                </Row>
                <Row>

                </Row>
            </Container>
            {/* <BottomImg /> */}
        </>
    )
}
export default AnimalAttack;