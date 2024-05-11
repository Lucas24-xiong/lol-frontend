import { Container, Col, Row, Card } from "react-bootstrap";
import './index.css'
import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function AnimalResultLegend(props) {
    const { animal_map_data } = props
    return (
        <>
            <Container id="map_search_mid_text">
                <Row>
                    <Col>
                        <div className='mid_text'>
                            Meet Your Local Wildlife VIPs! These critters are your top contenders in  the suburb you shared!
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col >
                        {
                            animal_map_data.map((item, index) => {
                                return <div key={`${index}-` + uuidv4()} className="map_legends">
                                    <span>
                                        <FontAwesomeIcon icon={faLocationDot} flip size="2xl" style={{ color: item.color }} />
                                    </span>
                                    <Link to='/search-ani-result'  state={{"ani_name":item.name}}>
                                        <img src={item.url} />
                                    </Link>
                                    <span style={{width:'35%'}}>
                                        {item.name}
                                    </span>
                                </div>
                            })
                        }
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default AnimalResultLegend;