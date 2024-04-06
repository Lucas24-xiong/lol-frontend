import { Container, Row, Col } from "react-bootstrap";
import './index.css'

function BottomImg() {
    return (
        <>
            <Container>
                <Row>
                    <Col  id="upload_bottom_img">
                        <div>
                            <img src="/asset/layout_img/bottom_img.png" />
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default BottomImg;