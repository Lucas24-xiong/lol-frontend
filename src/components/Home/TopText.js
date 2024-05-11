import { Container, Row, Col } from 'react-bootstrap';
import { Translator } from '@miracleufo/react-g-translator';
function TopText() {
    return (
        <>
            <Translator from='en' to='ja'>
                <Container className='home_text'>
                    <Row>
                        <Col className='text-center' sm={12} md={{ span: 6, offset: 3 }}>
                            <div>
                                <h1>
                                    Fauna <span className='title_text'>in a</span> Flash
                                </h1>
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                            <div id='koala_img'></div>
                        </Col>
                    </Row>
                    <Row>
                        <Col className='text-center' sm={12} md={{ span: 6, offset: 3 }}>
                            <div className='des_text' >
                                Hey, did you know? Australia's got the exclusive membership for 80% of its mammals!
                                Yep, that means you won't spot these furry friends anywhere else but here!
                                Ready to uncover the Aussie exclusives on your next adventure?"
                            </div>
                        </Col>
                    </Row>
                </Container>
            </Translator>
        </>
    )
}
export default TopText;