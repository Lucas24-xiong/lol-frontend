import { Container, Col, Row } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg.js";
import TopTextPop from './TopTextPop'
import FeaturesOption from './FeaturesOption'
function DescribeSearch() {
    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <TopTextPop />
                    </Col>
                </Row>
                <Row>
                        <FeaturesOption />
                </Row>
                <Row>
                    <Col>
                        <BottomImg />
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default DescribeSearch;