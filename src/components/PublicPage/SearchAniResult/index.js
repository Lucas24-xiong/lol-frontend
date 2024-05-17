import './index.css'
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import BottomImg from '../BottomImg';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios'
import ScrollToTop from '../../ScrollToTop';

function SearchAniResult() {
    const { state } = useLocation();
    let navigate = useNavigate();
    // get data from state
    const [animal_result, setAnimalResult] = useState({})
    const [spinner_flag, setSpinnerFlag] = useState(true)  // status of sponner
    const [findAniLocationBtnFlag, setFindAniLocationBtnFlag] = useState(true)
    // img onload event
    const imgOnLoad = () => {
        setSpinnerFlag(false)
        setFindAniLocationBtnFlag(false)
    }
    //find animal location 
    const findLocationHandler = () => {
        navigate('/animal-location-result', { state: { locations: animal_result.sightings_coords, ani_name: animal_result.name} });
    }

    // get safety info
    const getSafetyInfoHandler= () => {
        navigate('/safety-info', { state: { ani_name: animal_result.common_name } });
    }

    // send request when component mount
    useEffect(() => {
        if (state.ani_name) {
            axios.get('https://q1zo471as6.execute-api.ap-southeast-2.amazonaws.com/default/getAnimal', {
                params: {
                    "name": state.ani_name
                }
            })
                .then(response => {
                    if (response.data.message) throw response.data.message;
                    setAnimalResult(response.data)
                })
                .catch(error => {
                    alert(error)
                })
        }
    }, [])

    return (
        <>
            <ScrollToTop />
            <Container id="search_result_container">
                <Row  >
                    <Col lg={9} md={10} sm={11}>
                        <div id="result_ani_text">
                            <img alt='' src="/asset/layout_img/result_text.jpg" />
                            <div>
                                We found it!
                                <br />
                                The animal is &nbsp;
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    {animal_result.common_name}
                                </span> !!
                            </div>
                        </div>
                    </Col>
                    <Col className='search_result_ani_img' lg={{ span: 3, offset: 0 }} md={{ span: 5, offset: 6 }} sm={{ span: 6, offset: 4 }} xs={{ span: 7, offset: 4 }}>
                        <Card>
                            <Card.Body>
                                {spinner_flag && <Spinner animation="border" role="status">
                                </Spinner>}
                                <img src={animal_result.url} alt='animal_result.name' onLoad={imgOnLoad}
                                    style={{ display: spinner_flag ? 'none' : 'block' }} />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <br/>
                {/* insert probability ranges for image search */}
                <Row>
                    <Col style={{marginTop: '30px'}}>
                        {state.hasOwnProperty('confidence') && (state.confidence > 0.5) ? 
                                (state.confidence > 0.65 ? 
                                    (state.confidence > 0.8 ? 
                                        <div className='prob_range' style={{backgroundColor: 'green'}}>We are {state.confidence * 100}% confident with this animal search. Please check that the animal image being displayed matches what you actually encountered. If not, please use <a href="/describe-search">Descriptive Search</a>.</div> 
                                    : <div className='prob_range' style={{backgroundColor: 'yellow'}}>We are {state.confidence * 100}% confident with this animal search. Please check that the animal image being displayed matches what you actually encountered. If not, please use <a href="/describe-search">Descriptive Search</a>.</div> 
                                    ) 
                                : <div className='prob_range' style={{backgroundColor: 'red'}}>We are {state.confidence * 100}% confident with this animal search. Please check that the animal image being displayed matches what you actually encountered. If not, please use <a href="/describe-search">Descriptive Search</a>.</div> 
                                ) 
                        : <div></div>
                        }
                    </Col>
                </Row>
                <Row>
                    <Col id='ani_desc_fetures_text'>
                        <ul>
                            <li>
                                Scientific Name: {animal_result.name}
                            </li>
                            <li>
                                Common Name: {animal_result.common_name}
                            </li>
                            <li>
                                EPBC Status: {animal_result.epbc_status}
                            </li>
                            <li>
                                Description: {animal_result.description}
                            </li>
                            <li>
                                Recommended Actions: {animal_result.recommended_actions}
                            </li>
                        </ul>
                    </Col>
                </Row>
                <Row>
                    <Col className='text-center'>
                        <div >
                            <Button className='home_learn_btn' variant="success" disabled={findAniLocationBtnFlag} onClick={findLocationHandler} >
                                WHERE IS THIS ANIMAL FOUND?
                            </Button>
                        </div>
                        <div >
                            <Button className='home_learn_btn' variant="success" disabled={findAniLocationBtnFlag} onClick={getSafetyInfoHandler} >
                                WHAT TO DO IF I HAVE BEEN ATTACKED?
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
            {/* <BottomImg /> */}
        </>
    )
}
export default SearchAniResult;