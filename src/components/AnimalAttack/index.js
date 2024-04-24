import { Container, Row, Col, Form, InputGroup } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import animalNameData from '../../assets/data/animal_names.json'
import { ReactSearchAutocomplete } from 'react-search-autocomplete'

function AnimalAttack() {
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
                navigate('/safety-info', {state:{animals_result:response.data}})
            })
            .catch(err => {
                alert(err)
            })
    }

    // handle enter event
    const handleOnEnter = (e) => {
        if(e.code === "Enter"){
        let animal_name = document.querySelector('.search_name input').value.trim()
            handleOnSelect(animal_name)  // transmit item
        }
    }
    return (
        <>
            <Container id="img_search_container">
                <Row >
                    <Col>
                        <div class="top_text">
                            <img alt="" src="/asset/layout_img/top_text_container.png" />
                            <div>
                                Please share the name of the animal that might have attacked you.
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row id="mid_upload" >
                    <Col md={{ span: 5, offset: 2 }} sm={{ span: 7, offset: 0 }} xs={{ span: 7, offset: 0 }} lg={{ span: 4, offset: 3 }}>
                        <div onKeyUp={(e) => handleOnEnter(e)}>
                            {/* reference from react-search-autocomplete */}
                            <ReactSearchAutocomplete
                                items={animalNameData}
                                onSelect={handleOnSelect}
                                placeholder="Search for animals"
                                className='search_name'
                            />
                        </div>
                    </Col>
                </Row>
                <Row>

                </Row>
            </Container>
            <BottomImg />
        </>
    )
}
export default AnimalAttack;