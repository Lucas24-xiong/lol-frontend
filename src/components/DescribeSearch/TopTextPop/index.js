import { Container, Row, Col } from "react-bootstrap";
import './index.css'
function TopTextPop() {
    return (
        <>
            <Container>
                <Row>
                    <Col className="img_container" md={{ span: 4 }} sm={7} xs={8}>
                        <img id="forg_text" src="/asset/describe_img/frog_text.png" />
                        <img id="frog" src="/asset/describe_img/frog1.jpg" />
                        <div className="desc_text_left">
                            Select the keywords that<br />
                            best describe the animal <br />
                            you encountered 
                        </div>
                    </Col>
                    <Col className="img_container" md={{ span: 7, offset: 1 }}>
                        <img src="/asset/describe_img/right_top_text.png" />
                        <span className="desc_text_right" style={{ color: 'rgba(5, 113, 87, 1)' }}>
                            We are here to help you find the animal in a flash!
                        </span>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default TopTextPop;