
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faOtter, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import {  Container, Nav, Navbar, Row, Col, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import "./index.css"

import NameSearchAnimal from './NameSearchAnimal';


function Header() {
    // add active css style for nav bar
    const navClickHandler = (e) => {
        const nav_link = document.querySelectorAll('#header_container .nav-link')
        nav_link.forEach(item => {
            item.className = "nav-link"
        })
        if (e.target.tagName !== 'A') {  // avoid add class name to a svg or path tag
            let navgationDropDownNode = document.getElementById('navbarScrollingDropdown')
            navgationDropDownNode.className = "nav-link active"
        } else {
            e.target.className = "nav-link active"
        }
    }
    return (
        <div id='header_contariner'>
            <Navbar collapseOnSelect expand="md">
                <Container className='text-center justify-content-around' id='header_container'>
                    <Row md="auto" className="align-items-center justify-content-md-between justify-content-sm-center" style={{ width: "100%" }}>
                        <Row md="auto" className="align-items-center justify-content-start justify-content-" >
                            <Col style={{ textAlign: 'left' }} >
                                <Link to="/">
                                    <Navbar.Brand >
                                        <FontAwesomeIcon icon={faOtter} bounce />
                                    </Navbar.Brand>
                                </Link>
                            </Col>
                            <Col style={{ textAlign: 'right', padding: 0 }}>
                                <Navbar.Toggle aria-controls="responsive-navbar-nav" size="sm" />
                                <Navbar.Collapse id="responsive-navbar-nav">
                                    <Nav className="me-auto my-2 my-md-0">
                                        <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/">Home</Link>
                                        {/* title should be a object, so use a <></> to enclose it */}
                                        <NavDropdown title={<>Fauna Search <FontAwesomeIcon icon={faCaretDown} flip /></>} id="navbarScrollingDropdown" onClick={(e) => navClickHandler(e)} >
                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/upload-img-search">Image Search</Link>
                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/describe-search">Descriptive Search</Link>
                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/map-search">Map Search</Link>
                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/top-ten-animal">Top 10 Dangerous Animals</Link>
                                            
                                        </NavDropdown>

                                        <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/animal-attack">Animal Attack</Link>
                                        {/* <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="#">Iteration3</Link> */}
                                        <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/references">References</Link>
                                    </Nav>
                                </Navbar.Collapse>
                            </Col>
                            {/* </Router> */}
                        </Row>
                        <Col sm={{ span: 12 }} md={{ span: 8, offset: 2 }} lg={{ span: 3, offset: 0 }} >
                            <NameSearchAnimal />
                        </Col>
                    </Row>
                </Container>
            </Navbar>
        </div>
    )
}
export default Header;