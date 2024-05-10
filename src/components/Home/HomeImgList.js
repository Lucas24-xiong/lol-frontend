import { Container, Row, Col, Button } from 'react-bootstrap';
import { Translator } from '@miracleufo/react-g-translator';
const scrollToSubheader = () => {
    let targeElement = document.getElementById('home_subheader')
    targeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    })
}
function HomeImgList() {
    return (
        <>
            <Translator from='en' to='ja'>
                <Container id='img_list'>
                    <Row >
                        <Col className='text-center'>
                            <div >
                                <Button className='home_learn_btn' variant="success" onClick={scrollToSubheader}>
                                    Learn More About Australian Animals
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </Translator>
        </>
    )
}
export default HomeImgList;