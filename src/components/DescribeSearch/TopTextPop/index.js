import { Container, Row, Col } from "react-bootstrap";
import './index.css'
function TopTextPop() {
    return (
        <>
            <Container>
                <Row>
                    <Col className="img_container" md={{ span: 4 }} sm={7} xs={8}>
                        <img id="forg_text" src="/asset/describe_img/frog_text.jpg" />
                        <img id="frog" src="/asset/describe_img/frog1.jpg" />
                    </Col>
                    <Col className="img_container" md={{ span: 7, offset: 1 }}>
                        <img src="/asset/describe_img/right_top_text.jpg" />
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default TopTextPop;