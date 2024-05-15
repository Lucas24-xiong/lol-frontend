
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col, Button } from 'react-bootstrap';

function BackButton() {
    const goBack = () => {
        window.history.back(); // This will navigate back to the previous page in browser history
    };

    const left = faArrowLeftLong;

    return (
        <Container>
            <Row>
                <Col>
                    <Button onClick={goBack} style={{ width: 'fit-content' }}>
                        <FontAwesomeIcon icon={left} />
                    </Button>
                </Col>
            </Row>
        </Container>
    );
};
export default BackButton;