import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faOtter } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Form, InputGroup, Container, Nav, Navbar, Row, Col, NavbarCollapse } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import "./index.css"

function Footer() {
     // add active css style for nav bar
     const navClickHandler = (e) => {
        const nav_link = document.querySelectorAll('#footer_container .nav-link')
        nav_link.forEach(item => {
            item.className = "nav-link foot_link"
        })
        e.target.className = "nav-link foot_link active"
    }

    return (
        <div style={{marginTop: '100px'}}>
            {/* <Navbar collapseOnSelect expand="md"> */}
                <Container id='footer_container'  sm={{ span: 6, offset: 0 }}>
                    <Col className='footer_column' id='footer_description'>
                        <div className='footer_header'>Fauna in a Flash</div>
                        <div className='footer_text'>Fauna in a Flash is a comprehensive website designed to 
                        assist new international students in Victoria by providing concise yet thorough information 
                        on local fauna. Our platform offers valuable insights into both indigenous species and potential 
                        hazards, ensuring a safe and infomred experience in encountering Victoria's diverse wildlife.</div>
                    </Col>
                    <Col className='footer_column' id='footer_services' sm={{ span: 3, offset: 1 }}>
                        <div className='footer_header'>Our Services</div>
                        {/* <Navbar.Toggle aria-controls="responsive-navbar-nav" size="sm" /> */}
                        <Nav>
                            <Link onClick={(e) => navClickHandler(e)} className='nav-link foot_link' to="/upload-img-search">Let's Play Detective!</Link>
                        </Nav>
                        <Nav>
                            <Link onClick={(e) => navClickHandler(e)} className='nav-link foot_link' to="/describe-search">Unlock the Mystery!</Link>
                        </Nav>
                        <Nav>
                            <Link onClick={(e) => navClickHandler(e)} className='nav-link foot_link' to="/map-search">Spot the Animal!</Link>
                        </Nav>
                        <Nav>
                            <Link onClick={(e) => navClickHandler(e)} className='nav-link foot_link' to="/animal-attack">Animal Attack</Link>
                        </Nav>
                    </Col>
                    <Col className='footer_column' id='footer_explore' sm={{ span: 2, offset: 0 }}>
                        <div className='footer_header'>Explore More</div>
                        <Nav>
                            <Link onClick={(e) => navClickHandler(e)} className='nav-link foot_link' to="/">Home</Link>
                        </Nav>
                        <Nav>
                            <Link onClick={(e) => navClickHandler(e)} className='nav-link foot_link' to="/references">References</Link>
                        </Nav>
                    </Col>
                </Container>
            {/* </Navbar> */}
    </div>
    )
}

export default Footer;