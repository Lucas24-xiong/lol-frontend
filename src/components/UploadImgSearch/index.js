import { Container, Row, Col, Button, Form, Spinner, Alert } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import DownloadImage from './DownloadImage';
import { useState } from "react"
import { Link } from "react-router-dom";
import BackButton from '../PublicPage/BackButton.js';


function UploadImgSearch() {
    const navigate = useNavigate();
    const [alertMessage, setAlertMessage] = useState("")

    // click upload button event handler
    const uploadImageHandler = () => {
        // hide input or not 
        let file_upload = document.getElementById('file_input')
        if (file_upload.files.length == 0) return
        file_upload.setAttribute('disabled', true)
        let upload_btn = document.getElementById('btn_wrap')
        upload_btn.setAttribute('disabled', true)
        let spinner = document.getElementById('spinner_wrap')
        let upload_icon = document.querySelector('#upload_img_btn+span')
        spinner.style.display = 'block';
        upload_icon.style.display = 'none';
        // get input file for the request
        let file = file_upload.files[0]
        if (!file) return
        // file size limit
        if (file.size >= 35 * 1024 * 1024) {
            file_upload.removeAttribute('disabled')
            upload_btn.removeAttribute('disabled')
            spinner.style.display = 'none';
            upload_icon.style.display = 'inline-block';
            setAlertMessage("File size no greater than 35MB")
        }
        // file type limit
        if (!/^image\/.*/.test(file.type)) {
            file_upload.removeAttribute('disabled')
            upload_btn.removeAttribute('disabled')
            spinner.style.display = 'none';
            upload_icon.style.display = 'inline-block';
            setAlertMessage('Please upload JPG/JPEG/PNG file')
            return
        }
        let fileName = file.name
        let upload_img_btn = document.getElementById('upload_img_btn')
        upload_img_btn.innerHTML = fileName
        //send request to backend to get data
        axios.post('https://yprbcfmg52.execute-api.ap-southeast-2.amazonaws.com/default/imageSearch', file)
            .then(response => {
                console.log(response)
                if (response.data.message) throw response.data.message
                if (response.data.model === "primary") {  //get marched response
                    let name = response.data.name;
                    let confidence = response.data.confidence;
                    // navigate to search result page and transmit a state param ani_name
                    navigate('/search-ani-result', { state: { ani_name: name, confidence: confidence } });
                }else{
                    if(response.data.model === "fallback"){  // means don't get matched response and should send request to search by calss 
                        axios.get('https://equebi9de1.execute-api.ap-southeast-2.amazonaws.com/default/searchByClass',{
                            params: {
                                class: response.data.class
                            }
                        })
                            .then(response => {
                                navigate('/name-search-result', { state: { animals_result: response.data, state_origin: "fallback", class: response.config.params.class } });
                            })
                            .catch(err => {
                                setAlertMessage(err)
                            })
                    } else {
                        throw response.data.message
                    }
                }
            })
            .catch(err => {
                // error handler
                file_upload.removeAttribute('disabled')
                upload_btn.removeAttribute('disabled')
                spinner.style.display = 'none';
                upload_icon.style.display = 'inline-block';
                if(err.response.status === 503){
                    setAlertMessage("Request timed out, please try again")
                }else{
                    setAlertMessage("This image doesn't match anything")
                }
                
            })
    }

    return (
        <>
            <BackButton />
            <Container id="img_search_container">
                <Row >
                    <Col>
                        <div className="top_text">
                            <img alt="" src="/asset/layout_img/top_text_container.png" />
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
                    <Col md={{ span: 5, offset: 2 }} sm={{ span: 7, offset: 0 }} xs={{ span: 7, offset: 0 }} lg={{ span: 4, offset: 3 }}>
                        <div id="upload_wrap">
                            <Form.Group >
                                <Form.Control type="file" title="" size="sm" id="file_input" onChange={uploadImageHandler} accept=".jpg, .jpeg, .png" />
                            </Form.Group>
                            <Button variant="light" id="btn_wrap">
                                <span id="upload_img_btn">
                                    Upload an image
                                </span>
                                <span>
                                    <FontAwesomeIcon icon={faArrowUpFromBracket} />
                                </span>
                                <span id="spinner_wrap">
                                    <Spinner
                                        as="span"
                                        animation="border"
                                        size="sm"
                                        role="status"
                                        aria-hidden="true"
                                    />
                                </span>
                            </Button>
                        </div>
                        <Alert dismissible variant="danger" style={{ display: alertMessage ? "block" : "none" }}>
                            {alertMessage}
                        </Alert>
                    </Col>
                    <Col id="download_wrap" >
                        <DownloadImage imageUrl="https://inaturalist-open-data.s3.amazonaws.com/photos/378212785/large.jpeg" fileName="australian_magpie.jpg" />
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <div id='warning_text' style={{margin: 'auto', marginTop: '40px'}}>
                            Please ensure you maintain a safe distance when taking the animal's picture. Zoom in on the animal to better capture
                            it on the picture and be careful not to use flash as this may startle some animals. If you are unable to safely get a picture or 
                            feel unsafe in the vicinity of the animal, you can use <Link to="/describe-search">Descriptive Search</Link> instead.
                        </div>
                    </Col>
                </Row>
            </Container>
            {/* <BottomImg /> */}
        </>
    )
}
export default UploadImgSearch;