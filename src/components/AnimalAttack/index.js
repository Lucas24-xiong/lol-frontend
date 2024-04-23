import { Container, Row, Col, Form, InputGroup } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faOtter, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { useState} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./index.css"

function AnimalAttack() {
    const navigate = useNavigate();
    const [searchInputNameValue, setSearchInputNameValue] = useState('')

    // click upload button event handler
    const searchAnimalByName = (e) => {
        console.log(searchInputNameValue)
        axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName',{
            params:{
                name:searchInputNameValue
            }
        })
        .then(response=>{
            if (!response.data[0]) throw response.data.message;
                let name = response.data[0].name;
                // navigate to search result page and transmit a state param ani_name
                navigate('/safety-info', { state: { ani_name: name } });
        })
        .catch(err=>{
            alert(err)
        })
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
                    <InputGroup size="sm">
                        <InputGroup.Text id="inputGroup-sizing-sm" onClick={searchAnimalByName}>
                            <FontAwesomeIcon icon={faMagnifyingGlass} beat />
                        </InputGroup.Text>
                        <Form.Control
                            placeholder="Search for animals"
                            aria-label="search animal"
                            value={searchInputNameValue}
                            onChange={(e) => setSearchInputNameValue(e.target.value)}
                            onKeyUp={ (e) => e.code == 'Enter'? searchAnimalByName(): ''}
                        />
                    </InputGroup>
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