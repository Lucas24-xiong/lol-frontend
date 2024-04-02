
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faOtter } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Form, InputGroup, Container, Nav, Navbar, Row, Col } from 'react-bootstrap';
import "./index.css"

function Header() {
    return (
        <div id='header_contariner'>
            <Navbar collapseOnSelect expand="md">
                <Container className='text-center justify-content-around'>
                    <Row md="auto" className="align-items-center justify-content-md-between justify-content-sm-center" style={{ width: "100%" }}>
                        <Row md="auto" className="align-items-center justify-content-start">
                            <Col style={{textAlign:'left'}} >
                                <Navbar.Brand href="#home">
                                    <FontAwesomeIcon icon={faOtter} bounce />
                                </Navbar.Brand>
                            </Col>
                            <Col style={{textAlign:'right'}}>
                                <Navbar.Toggle aria-controls="responsive-navbar-nav" size="sm" />
                                <Navbar.Collapse id="responsive-navbar-nav">
                                    <Nav className="me-auto my-2 my-md-0">
                                        {/* <Nav.Link href="#imageSearch">Home</Nav.Link> */}
                                        <Nav.Link href="#imageSearch">Image Search</Nav.Link>
                                        <Nav.Link href="#descriptiveSearch">Descriptive Search</Nav.Link>
                                        <Nav.Link href="#mapSearch">Map Search</Nav.Link>
                                    </Nav>
                                </Navbar.Collapse>
                            </Col>
                        </Row>
                        {/* <Col ></Col> */}
                        <Col sm={{ span: 12 }} md={{ span: 8, offset: 2 }} lg={{ span: 3, offset: 0 }} >
                            <Form>
                                <InputGroup size="sm">
                                    <InputGroup.Text id="inputGroup-sizing-sm">
                                        <FontAwesomeIcon icon={faMagnifyingGlass} beat />
                                    </InputGroup.Text>
                                    <Form.Control
                                        placeholder="Search for animals"
                                        aria-label="search animal"
                                        bg="primary"
                                    />
                                </InputGroup>
                            </Form>
                        </Col>
                    </Row>
                </Container>
            </Navbar>
            <br />
        </div>
    )
}
export default Header;