import { Container, Row, Col, Button } from 'react-bootstrap';
import './index.css'
function CompareOrganization() {
    return (
        <>
            <Container>
                <Row >
                    <Col>
                        <div className="conservation_top_text">
                            <img alt="" src="/asset/layout_img/conservation_top.png" />
                            <div>
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    Animal Conservation Organisations
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default CompareOrganization;