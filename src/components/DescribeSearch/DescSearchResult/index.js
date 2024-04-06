import './index.css'
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
function DescSearchResult() {
    const animal_list = [
        {
            "name": "Uperoleia martini",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/red_kangaroo.jpg'
        },
        {
            "name": "Uperoleia martini",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/red_kangaroo.jpg'
        },
        {
            "name": "Uperoleia martini",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/red_kangaroo.jpg'
        },
        {
            "name": "xxxxx",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/koala.jpg'
        },
        {
            "name": "zzzz",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/king_parrot.jpg'
        },
        {
            "name": "Uperoleia martini",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/red_kangaroo.jpg'
        },
        {
            "name": "xxxxx",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/koala.jpg'
        },
        {
            "name": "zzzz",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/king_parrot.jpg'
        },
        {
            "name": "Uperoleia martini",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/red_kangaroo.jpg'
        },
        {
            "name": "xxxxx",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/koala.jpg'
        },
        {
            "name": "zzzz",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/king_parrot.jpg'
        },
        {
            "name": "zzzz",
            "characteristics": [
                "4 legs",
                "brown body",
                "grey body",
                "brown belly",
                "grey belly"
            ],
            "url": '/asset/home_img/king_parrot.jpg'
        },
    ]
    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <img id='mid_text' src='/asset/describe_img/sub_title.jpg' />
                    </Col>
                </Row>
                <Row className='result_ani_img' xs={2} md={4} lg={6} xl={8} >
                    {
                        animal_list.map((item, index) => {
                            return <Col key={index}>
                                <Link
                                    to='/search-ani-result' state= {{ ani_data: item}}  > 
                                    <Card>
                                        <Card.Body>
                                            <img src={item.url} />
                                        </Card.Body>
                                    </Card>
                                </Link>
                            </Col>
                        })
                    }
                </Row>
            </Container>
        </>
    )
}
export default DescSearchResult;