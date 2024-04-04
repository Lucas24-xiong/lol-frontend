import { Container, Row, Col } from "react-bootstrap";
import './bottomImg.css'

function BottomImg() {
    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <div id="upload_bottom_img">
                            <img src="/asset/layout_img/bottom_img.png" />
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default BottomImg;