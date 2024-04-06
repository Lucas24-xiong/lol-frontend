import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { Container, Col, Row, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
function MapSearch() {
    const postcodeHandler = () => {
        // let file = document.getElementById('file_input').files[0]
        // if(!file)  return
        // if(!/^image\/.*/.test(file.type))  {
        //     alert('Please upload JPG/JPEG/PNG file')
        //     return
        // }
        // let fileName = file.name
        // let upload_img_btn = document.getElementById('upload_img_btn')
        // upload_img_btn.innerHTML = fileName
        // axios.post('https://n4vy075xg1.execute-api.ap-southeast-2.amazonaws.com/default/searchByImage',file)
        // .then(response=>{
        //     console.log(response)
        // })
        // .catch(err=>{
        //     console.log(err)
        // })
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
                            <Form.Group >
                                <Form.Control size="sm" onChange={(e) => postcodeHandler(e)} placeholder="input 4 digital number" />
                                <Button variant="light" id="map_btn_wrap">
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