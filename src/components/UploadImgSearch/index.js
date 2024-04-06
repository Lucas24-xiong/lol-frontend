import { Container, Row, Col, Button, Form, Alert } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';


function UploadImgSearch() {

    const uploadImageHandler = () => {
        let file = document.getElementById('file_input').files[0]
        if(!file)  return
        if(!/^image\/.*/.test(file.type))  {
            alert('Please upload JPG/JPEG/PNG file')
            return
        }
        let fileName = file.name
        let upload_img_btn = document.getElementById('upload_img_btn')
        upload_img_btn.innerHTML = fileName
        axios.post('https://n4vy075xg1.execute-api.ap-southeast-2.amazonaws.com/default/searchByImage',file)
        .then(response=>{
            console.log(response)
        })
        .catch(err=>{
            console.log(err)
        })
    }

    return (
        <>
            <Container id="img_search_container">
                <Row >
                    <Col>
                        <div id="top_text">
                            <img src="/asset/layout_img/top_text_container.png" />
                            <div>
                                Upload your snapshot!
                                <br />
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    We will find the animal in a Flash
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row id="mid_upload" >
                    <Col md={{ span: 5, offset: 4 }} sm={{ span: 7, offset: 3 }} xs={{ span: 7, offset: 3 }} lg={{ span: 4, offset: 5 }}>
                        <div id="upload_wrap">
                            <Form.Group >
                                <Form.Control type="file" size="sm" id="file_input" onChange={uploadImageHandler} accept=".jpg, .jpeg, .png"/>
                            </Form.Group>
                            <Button variant="light" id="btn_wrap">
                                <span id="upload_img_btn">
                                    Upload an image
                                </span>
                                <span>
                                    <FontAwesomeIcon icon={faArrowUpFromBracket} />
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
export default UploadImgSearch;