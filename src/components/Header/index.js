
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faOtter, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { Container, Nav, Navbar, Row, Col, NavDropdown, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import "./index.css"
import NameSearchAnimal from './NameSearchAnimal';
import { useState } from 'react';

// import translateLanguage from 'utils/translateLanguage';

import { Translator } from '@miracleufo/react-g-translator';






function Header() {
    const [currentLanguage, setCurrentLanguage] = useState("");
    const [oldLanguage, setOldLanguage] = useState("");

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

    //change language
    const languageChangeHandler = async (e) => {
        setOldLanguage(currentLanguage)
        setCurrentLanguage(e.target.value)
        // console.log(currentLanguage)
        // console.log(oldLanguage)
    }

    return (

        <div id='header_contariner'>
            <Navbar collapseOnSelect expand="md">
                <Container className='text-center justify-content-around' id='header_container'>
                    <Row md="auto" className="align-items-center justify-content-md-between justify-content-sm-center" style={{ width: "100%"}}>
                        <Translator from={oldLanguage} to={currentLanguage}>
                            <Row md="auto" className="align-items-center justify-content-start justify-content-" >
                                <Col style={{ textAlign: 'left' }} >
                                    <Link to="/">
                                        <Navbar.Brand style={{margin:0}} >
                                            {/* <FontAwesomeIcon icon={faOtter} bounce /> */}
                                            <img src='/logo.jpg' style={{width:'50px', borderRadius:'5px'}} />
                                        </Navbar.Brand>
                                    </Link>
                                </Col>
                                <Col style={{ textAlign: 'right', padding: 0 }}>
                                    <Navbar.Toggle aria-controls="responsive-navbar-nav" size="sm" />
                                    <Navbar.Collapse id="responsive-navbar-nav">
                                        <Nav className="me-auto my-2 my-md-0">
                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/">Home</Link>
                                            {/* title should be a object, so use a <></> to enclose it */}

                                            <NavDropdown title={
                                                <Translator from={oldLanguage} to={currentLanguage}>
                                                    <>Fauna Search <FontAwesomeIcon icon={faCaretDown} flip /></>
                                                </Translator>
                                            } id="navbarScrollingDropdown" onClick={(e) => navClickHandler(e)} >
                                                <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/upload-img-search">Image Search</Link>
                                                <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/describe-search">Descriptive Search</Link>
                                                <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/map-search">Map Search</Link>
                                                <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/top-ten-animal">Top 10 Dangerous Animals</Link>
                                            </NavDropdown>

                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/animal-attack">AnimalAttack</Link>
                                            <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/references">References</Link>

                                            <NavDropdown title={
                                                <Translator from={oldLanguage} to={currentLanguage}>
                                                    <>Conservation<FontAwesomeIcon icon={faCaretDown} flip /></>
                                                </Translator>
                                            }  onClick={(e) => navClickHandler(e)} >
                                                <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/conservation">Know Your Organisations!</Link>
                                                <Link onClick={(e) => navClickHandler(e)} className='nav-link' to="/conservation">Compare the Organisations!</Link>
                                            </NavDropdown>
                                        </Nav>
                                    </Navbar.Collapse>
                                </Col>
                                {/* </Router> */}
                            </Row>
                        </Translator>
                        {/* <Col sm={{ span: 4 }} md={{ span: 4 }} lg={{ span: 2, offset: 0 }} > */}
                            
                        {/* </Col> */}
                        <Translator from={oldLanguage} to={currentLanguage}>
                            <Col sm={{ span: 12 }} md={{ span: 12}} xl={{ span: 4, offset: 0 }} lg={{ span: 8, offset: 2 }} style={{ display:'flex' }}>
                            <Form.Select id='language_select' aria-placeholder='Translate' size="sm" onChange={languageChangeHandler} value={currentLanguage}>
                                <option value="en">English</option>
                                <option value="ko">한국어</option>
                                <option value="ja">日本語</option>
                            </Form.Select>
                                <NameSearchAnimal />
                            </Col>
                        </Translator>
                    </Row>
                </Container>
            </Navbar>
        </div>
    )
}
export default Header;