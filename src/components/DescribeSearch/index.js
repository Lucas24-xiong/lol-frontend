import { Container, Col, Row } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import TopTextPop from './TopTextPop'
import FeaturesOption from './FeaturesOption'
import DescSearchResult from "./DescSearchResult/index.js";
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
                <DescSearchResult />
            </Container>

        </>
    )
}
export default DescribeSearch;