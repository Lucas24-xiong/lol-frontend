import './index.css'
import TopTenAnimalCardAnimalCard from './TopTenAnimalCard.js'
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import axios from 'axios';
function TopTenAnimal() {
    const [topTenAnimals, setTopTenAnimal] = useState([]);
    const [spinner_flag, setSpinnerFlag] = useState(true)
    useEffect(() => {
        axios.get('https://ehd9lkx69h.execute-api.ap-southeast-2.amazonaws.com/default/getCommonDangerousAnimals')
            .then(res => {
                setTopTenAnimal(res.data.slice(0, 10))
                setSpinnerFlag(false)
            }).catch(err => {
                console.log(err)
            })
    }, [])

    return (
        <>
            <Container>
                <Row >
                    <Col>
                        <div className="top_ten_text">
                            <img alt="" src="/asset/layout_img/top_ten.png" />
                            <div>
                                <span style={{ color: 'rgba(5, 113, 87, 1)' }}>
                                    Beware The Beast! <br />
                                </span>
                                Top Dangerous Animals of Victoria
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row>
                {spinner_flag && <Spinner className='top_ten_spinner' animation="border" role="status">
                </Spinner>}
                    <Col style={{ display: spinner_flag ? 'none' : 'block' }}>
                        {
                            topTenAnimals.map((item, index) => {
                                return <TopTenAnimalCardAnimalCard key={index} item={item} />
                                
                            })
                        }
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default TopTenAnimal;