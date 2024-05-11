import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Translator } from '@miracleufo/react-g-translator';

function SearchCard() {
    return (
        <>
            <Translator from='en' to='ja'>
                <Container className='home_text'>
                    <Row className='justify-content-between'>
                        <Col md={{ span: 8, offset: 2 }} lg={{ span: 4, offset: 0 }}  >
                            <Card>
                                <Card.Body>
                                    <Card.Title>Let's Play Detective!</Card.Title>
                                    <Card.Text>
                                        Upload a pic of the animal you've spotted and let us
                                        unravel its identity for you! It's like having your own personal wildlife detective!
                                    </Card.Text>
                                    <Link to='upload-img-search'>
                                        <Button className='home_card_btn'>
                                            Upload an image
                                        </Button>
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={{ span: 8, offset: 2 }} lg={{ span: 4, offset: 0 }}  >
                            <Card>
                                <Card.Body>
                                    <Card.Title>Unlock the Mystery!</Card.Title>
                                    <Card.Text>
                                        Let's Play Detective! Describe the animal you're curious about and we'll uncover
                                        its identity for you. It's like having your own personal wildlife investigator!
                                    </Card.Text>
                                    <Link to='describe-search'>
                                        <Button className='home_card_btn'>Describe an animal</Button>
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={{ span: 8, offset: 2 }} lg={{ span: 4, offset: 0 }} >
                            <Card>
                                <Card.Body>
                                    <Card.Title>Spot the Animal!</Card.Title>
                                    <Card.Text>
                                        Map your wildlife adventure! Discover all the animals
                                        awaiting your next trip destination and make every moment count!
                                    </Card.Text>
                                    <Link to='map-search'>
                                        <Button className='home_card_btn'>Map Search</Button>
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>
                </Container>
            </Translator>
        </>
    )
}
export default SearchCard;