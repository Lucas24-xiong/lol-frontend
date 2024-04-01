import { Container, Row, Col, Button, Card } from 'react-bootstrap';
// import HomeCarousel from './HomeCarousel ';
import './index.css'

function Home() {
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
                <Row className='justify-content-between'>
                    <Col>
                        So what do we do ?
                    </Col>
                </Row>

                <Row className='justify-content-between'>
                    <Col >
                        <Card>
                            <Card.Body>
                                <Card.Title>Image Search</Card.Title>
                                <Card.Text>
                                Upload an image of 
                                the animal you would like to know more 
                                about and we will identify it for you !!
                                </Card.Text>
                                <Button className='home_card_btn'>Upload an image</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col >
                        <Card>
                            <Card.Body>
                                <Card.Title>Image Search</Card.Title>
                                <Card.Text>
                                Upload an image of 
                                the animal you would like to know more 
                                about and we will identify it for you !!
                                </Card.Text>
                                <Button className='home_card_btn'>Upload an image</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col >
                        <Card>
                            <Card.Body>
                                <Card.Title>Image Search</Card.Title>
                                <Card.Text>
                                Upload an image of 
                                the animal you would like to know more 
                                about and we will identify it for you !!
                                </Card.Text>
                                <Button className='home_card_btn'>Upload an image</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    
                </Row>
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