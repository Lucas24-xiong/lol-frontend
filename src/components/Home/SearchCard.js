import { Container, Row, Col, Button, Card } from 'react-bootstrap';

function SearchCard() {
    return (
        <>
            <Container className='home_text'>
                <Row className='justify-content-between'>
                    <Col md = {{span:8, offset:2}} lg={{span:4,offset:0}}  >
                        <Card>
                            <Card.Body>
                                <Card.Title>Image Search</Card.Title>
                                <Card.Text>
                                Upload an image of the animal you would like to know more 
                                about and we will identify it!!
                                </Card.Text>
                                <Button className='home_card_btn'>Upload an image</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md = {{span:8, offset:2}}  lg={{span:4,offset:0}}  >
                        <Card>
                            <Card.Body>
                                <Card.Title>Descriptive Search</Card.Title>
                                <Card.Text>
                                Describe the animal you would like to know more about,  
                                and we will identify it for you!!
                                </Card.Text>
                                <Button className='home_card_btn'>Describe an animal</Button>
                            </Card.Body>
                        </Card>
                    </Col> 
                    <Col md = {{span:8, offset:2}}  lg={{span:4,offset:0}} >
                        <Card>
                            <Card.Body>
                                <Card.Title>Map Search</Card.Title>
                                <Card.Text>
                                Map Search See all the animals present in 
                                your next trip location to make it worth your time!!
                                </Card.Text>
                                <Button className='home_card_btn'>Map Search</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    
                </Row>
            </Container>
        </>
    )
}
export default SearchCard;