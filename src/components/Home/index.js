import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import './index.css'
import SearchCard from './SearchCard';
import TopText from './TopText';

function Home() {
    return (
        <>
            <Container className='home_text'>
                
                <TopText></TopText>

                <Row className='justify-content-between'>
                    <Col>
                        So what do we do ?
                    </Col>
                </Row>

                <SearchCard />

                <Row>
                    <Col>
                    {/* <img src='/asset/home_img/painting_koala.png'/> */}
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default Home;