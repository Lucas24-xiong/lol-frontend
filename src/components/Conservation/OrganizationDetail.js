import { Container, Row, Col, Button } from 'react-bootstrap';
import './index.css'
import AnimalLocationResult from '../MapSearch/AnimalLocationResult';
import { useNavigate } from 'react-router-dom';
function OrganizationDetail() {
    const navigate = useNavigate();
    const compareHandler = () =>{
        navigate('/compare_detail')
    }
    return (
        <>
            <Container>
                <Row >
                    <Col>
                        <div className="conservation_top_text">
                            <img alt="" src="/asset/layout_img/conservation_top.png" />
                            <div>
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    Animal Conservation Organisations
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row className='organization_detail'>
                    <h4>
                        World Wide Fund
                        - Australia
                    </h4>
                    <p>
                        <img align='left' src='/asset/home_img/koala.jpg' />
                        <p>
                            We have towering eucalypt forests, home to animals, including koalas and greater gliders.
                            Intricate river systems, where platypus hide. Rugged ranges and red earth, where wallabies bounce.
                            And then there are our magnificent beaches and seascapes, where marine turtles nest and whales make their annual migration.
                            Our geographical isolation means many of these animals and plants have evolved over time and are unique to Australia. Sadly,
                            more than 550 of our native animals are at risk of being lost forever. Habitat destruction, invasive predators, inappropriate
                            fires and the increasing impacts of a changing climate are pushing many of our precious wildlife to the brink of extinction.
                            We've already lost more than 60 of our unique species.
                        </p>
                    </p>
                    <p>
                        WWF-Australia is working in partnership with Traditional Owners, communities, organisations, businesses and individuals to protect
                        our threatened wildlife, restore their habitats and turn the tide on our extinction crisis. This work is only possible thanks to our
                        incredible supporters. Together, we can Regenerate Australia and save our unique wildlife.

                    </p>
                    <p>
                        Website Link : <a href='https://wwf.org.au' style={{ color: '#1AEDE0', textDecoration: 'underline' }}>https://wwf.org.au</a>
                    </p>
                </Row>

                <Row>
                    <Col className='text-center'>
                        <div >
                            <Button className='home_learn_btn' variant="success" onClick={compareHandler} >
                                Compare the Organisations!
                            </Button>
                        </div>
                    </Col>
                    <h3 style={{color:'white', marginBottom:'20px'}}>
                        Visit us:
                    </h3>
                    <div className='organization-map'>
                        <AnimalLocationResult mark_locations={[{
                            "lat": -38.3925933333,
                            "lon": 142.2116583333
                        },
                        {
                            "lat": -38.4352833333,
                            "lon": 144.8438866667
                        }]} />
                    </div>
                </Row>
            </Container>
        </>
    )
}
export default OrganizationDetail;