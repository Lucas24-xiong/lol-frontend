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
                                Learn More About Australia Animals!!
                            </Button>
                        </div>
                    </Col>
                </Row>
                <Row className='justify-content-between'>
                    <Col className='float_img img1' sm={{ span: 8, offset: 2 }} md={{ span: 5, offset: 1 }} lg={{ span: 3, offset: 0 }}>
                        <img alt='red kangaroo' src='/asset/home_img/red_kangaroo.jpg' />
                    </Col>
                    <Col className='float_img img2' sm={{ span: 8, offset: 2 }} md={{ span: 5, offset: 1 }} lg={{ span: 3, offset: 0 }}>
                        <img alt='laughing kookaburra' src='/asset/home_img/laughing_kookaburra.jpg' />
                    </Col>
                    <Col className='float_img img3' sm={{ span: 8, offset: 2 }} md={{ span: 5, offset: 1 }} lg={{ span: 3, offset: 0 }}>
                        <img alt='koala' src='/asset/home_img/koala.jpg' />
                    </Col>
                    <Col className='float_img img4' sm={{ span: 8, offset: 2 }} md={{ span: 5, offset: 1 }} lg={{ span: 3, offset: 0 }}>
                        <img alt='king parrot' src='/asset/home_img/king_parrot.jpg' />
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default HomeImgList;