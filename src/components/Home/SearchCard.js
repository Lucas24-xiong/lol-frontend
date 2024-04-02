import { Container, Row, Col, Button, Card } from 'react-bootstrap';

function SearchCard() {
    return (
        <>
            <Container className='home_text'>
                <Row className='justify-content-between'>
                    <Col xs = {12} sm={4}  >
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
                    <Col xs = {12} sm={4} >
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
                    <Col xs = {12} sm={4}>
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
            </Container>
        </>
    )
}
export default SearchCard;