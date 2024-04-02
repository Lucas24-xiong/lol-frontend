import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import './index.css'
import SearchCard from './SearchCard';
import TopText from './TopText';
import HomeImgList from './HomeImgList';

function Home() {
    return (
        <>
            <Container className='home_text'>

                <TopText></TopText>
                <HomeImgList />
                <Row >
                    <Col className='text-center'>
                        <div >
                            <Button id='home_learn_btn'>
                                Learn More About Australia Animals!!
                            </Button>
                        </div>
                    </Col>
                </Row>
                
                <Row className='justify-content-between'>
                    <Col >
                        <h2>
                        So what do we do ?
                        </h2>
                    </Col>
                </Row>

                <SearchCard />

                <Row>
                    <Col >
                        <div id='bottom_img'></div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default Home;