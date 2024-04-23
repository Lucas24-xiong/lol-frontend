import { Link } from 'react-router-dom';
import {  useState } from "react";
import {Col, Card, Spinner } from 'react-bootstrap';
function AnimalCard(props) {
    const {item,index} = props
    // set spinner when image loading
    const [spinner_flag, setSpinnerFlag] = useState(true)
    const imgOnLoad = () => {
        setSpinnerFlag(false)
    }
    return (
        <>
            <Col key={index}>
                <Link className='animal_search_card'
                    to='/search-ani-result' state={{ ani_name: item.name || item.common_name}}  >
                    <Card>
                        <Card.Body>
                            {spinner_flag && <Spinner animation="border" role="status">
                            </Spinner>}
                            <img
                                src={item.url}
                                alt={item.name}
                                onLoad={imgOnLoad}
                                style={{ display: spinner_flag ? 'none' : 'block' }}
                            />
                        </Card.Body>
                    </Card>
                    <h4>
                        {item.name || item.common_name}
                    </h4>
                </Link>
            </Col>
        </>
    )
}
export default AnimalCard;