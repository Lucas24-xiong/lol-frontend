import { Container, Row, Col, Button } from 'react-bootstrap';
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
                <Row className='justify-content-between'>
                    
                </Row>
            </Container>
        </>
    )
}
export default HomeImgList;