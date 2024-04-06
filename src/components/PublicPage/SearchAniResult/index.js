import './index.css'
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import BottomImg from '../BottomImg';
import { useLocation } from 'react-router-dom';
function SearchAniResult() {
    const { state } = useLocation();
    const animal_result = state && state.ani_data || {
        "name": "xxxxx",
        "characteristics": [
            "4 legs",
            "brown body",
            "grey body",
            "brown belly",
            "grey belly"
        ],
        "url": '/asset/home_img/koala.jpg'
    };
    const ani_text_list = ['Kangaroo attacks are rare, but not unheard of.',
        'Their powerful kicks can cause severe bruising and internal injuries.',
        `If a kangaroo attacks,keep an eye on it and get away as quickly as possible while keeping low in a crouch, 
    because the kangaroo is less likely to give chase. If the attack persists and you can\'t escape,
     drop down low, curl into a ball, protect your head with your arms and call for help.`,
        'Do not walk directly towards a kangaroo.'

    ]
    return (
        <>
            <Container id="search_result_container">
                <Row  >
                    <Col lg={9} md={10} sm={11}>
                        <div id="result_ani_text">
                            <img src="/asset/layout_img/result_text.jpg" />
                            <div>
                                We found it!
                                <br />
                                The animal is &nbsp;
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    {animal_result.name}
                                </span> !!
                            </div>
                        </div>
                    </Col>
                    <Col className='search_result_ani_img' lg={{ span: 3, offset: 0 }} md={{ span: 5, offset: 5 }} sm={{ span: 6, offset: 4 }} xs={{ span: 7, offset: 4 }}>
                        <Card>
                            <Card.Body>
                                <img src={animal_result.url} />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <br />
                <Row>
                    <Col id='ani_desc_fetures_text'>
                        <ul>
                            {
                                ani_text_list.map((item,index) => {
                                    return <li key={index}>
                                        {item}
                                    </li>
                                })
                            }
                        </ul>
                    </Col>
                </Row>
                <Row>
                    <Col className='text-center'>
                        <div >
                            <Button className='home_learn_btn' variant="success" style={{ marginLeft: '2%' }}>
                                WHERE IS THIS ANIMAL FOUND
                            </Button>
                        </div>
                    </Col>
                </Row>

            </Container>
            <BottomImg />
        </>
    )
}
export default SearchAniResult;