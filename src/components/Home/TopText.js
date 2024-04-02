import { Container, Row, Col, Button, Card } from 'react-bootstrap';
function TopText() {
    return (
        <>
            <Container className='home_text'>
                <Row className='justify-content-between'>
                    <Col lg={{span:6, offset:3}}  md={{span:8, offset:2}}>
                        <h1>
                            Fauna <span>in a</span> Flash
                        </h1>
                        <div >
                            Hey, did you know? Australia's got the exclusive membership for 80% of its mammals!
                            Yep, that means you won't spot these furry friends anywhere else but here!
                            Ready to uncover the Aussie exclusives on your next adventure?"
                        </div>
                        <div>
                            <Button id='home_learn_btn'>
                                Learn More About Australia Animals!!
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default TopText;