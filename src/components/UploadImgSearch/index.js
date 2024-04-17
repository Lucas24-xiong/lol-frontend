import { Container, Row, Col, Button, Form, Spinner } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import DownloadImage from './DownloadImage';


function UploadImgSearch() {
    const navigate = useNavigate();

    // click upload button event handler
    const uploadImageHandler = () => {
        // hide input or not 
        let file_upload = document.getElementById('file_input')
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
        // file type limit
        if (!/^image\/.*/.test(file.type)) {
            alert('Please upload JPG/JPEG/PNG file')
            return
        }
        let fileName = file.name
        let upload_img_btn = document.getElementById('upload_img_btn')
        upload_img_btn.innerHTML = fileName
        //send request to backend to get data
        axios.post('https://n4vy075xg1.execute-api.ap-southeast-2.amazonaws.com/default/searchByImage', file)
            .then(response => {
                if (!response.data[0]) throw response.data.message;
                let name = response.data[0].name;
                // send reqeust abagin by name
                axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName', {
                    params: {
                        "name": name
                    }
                })
                    .then(response => {
                        // error handler  throw error
                        if (!response.data[0]) throw response.data.message;
                        navigate('/search-ani-result', { state: { "ani_data": response.data[0] } });
                    })
                    .catch(error => {
                        // error handler
                        alert(error)
                        spinner.style.display = 'none';
                        upload_icon.style.display = 'inline-block';
                    })

            })
            .catch(err => {
                // error handler
                file_upload.removeAttribute('disabled')
                upload_btn.removeAttribute('disaboled')
                alert(err)
                // alert("No matches found, try outher again")
                spinner.style.display = 'none';
                upload_icon.style.display = 'inline-block';
            })
    }

    return (
        <>
            <Container id="img_search_container">
                <Row >
                    <Col>
                        <div id="top_text">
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
                    </Col>
                    <Col id="download_wrap" >
                        <DownloadImage imageUrl="https://inaturalist-open-data.s3.amazonaws.com/photos/345605781/large.png" fileName="regent_honeyeater.jpg" />
                    </Col>
                </Row>
                <Row>

                </Row>
            </Container>
            <BottomImg />
        </>
    )
}
export default UploadImgSearch;