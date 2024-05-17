import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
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
                                <Link style={{textDecoration:"none",color:"#1d1f1e"}} to="/describe-search">Learn More About Australian Animals</Link>
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default HomeImgList;