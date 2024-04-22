import './index.css'
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useContext, useState } from "react";
import { DescribeFeaturePageContext } from '../index'
function DescSearchResult() {
    const { describeSearchData } = useContext(DescribeFeaturePageContext);
    const animal_list = describeSearchData;
    // set spinner when image loading
    const [spinner_flag, setSpinnerFlag] = useState(true)
    const imgOnLoad = () => {
        setSpinnerFlag(false)
    }
    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <img id='mid_text' src='/asset/describe_img/sub_title.jpg' />
                    </Col>
                </Row>
                <Row className='result_ani_img' xl={4}  lg={4} md={4} xs={2} >
                    {
                        animal_list.map((item, index) => {
                            return <Col key={index}>
                                <Link className='animal_search_card'
                                    to='/search-ani-result' state={{ ani_name: item.name }}  >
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
                                        {item.name}
                                    </h4>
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