import { Container, Row, Col, Button, Form } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg.js";
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons';


function UploadImgSearch() {
    const uploadImageHandler = () => {
        let fileName = document.getElementById('file_input').files[0].name
        let upload_img_btn = document.getElementById('upload_img_btn')
        upload_img_btn.innerHTML = fileName
        //then send request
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
                            <Form.Group controlId="formFileSm" className="mb-3">
                                <Form.Control type="file" size="sm" id="file_input" onChange={uploadImageHandler} />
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
                <BottomImg />
            </Container>
        </>
    )
}
export default UploadImgSearch;