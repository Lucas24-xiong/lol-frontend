import { Container, Row, Col } from 'react-bootstrap';
function HomeImgList() {
    return (
        <>
            <Container id='img_list'>
                <Row className='justify-content-between'>
                    <Col className='float_img' sm={{span:8, offset:2}} md={{span:5, offset:1}} lg={{span:3, offset:0}}>
                        <img alt='king parrot' src='/asset/home_img/king_parrot.jpg' />
                    </Col>
                    <Col className='float_img' sm={{span:8, offset:2}} md={{span:5, offset:1}} lg={{span:3, offset:0}}>
                        <img alt='koala' src='/asset/home_img/koala.jpg' />
                    </Col>
                    <Col className='float_img' sm={{span:8, offset:2}} md={{span:5, offset:1}} lg={{span:3, offset:0}}>
                        <img alt='laughing kookaburra' src='/asset/home_img/laughing_kookaburra.jpg' />
                    </Col>
                    <Col className='float_img' sm={{span:8, offset:2}} md={{span:5, offset:1}} lg={{span:3, offset:0}}>
                        <img alt='miriam fischer' src='/asset/home_img/king_parrot.jpg' />
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default HomeImgList;