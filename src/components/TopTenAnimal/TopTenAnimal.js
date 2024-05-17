import './index.css'
import TopTenAnimalCardAnimalCard from './TopTenAnimalCard.js'
import { Container, Row, Col } from 'react-bootstrap';
import topTenAnimals from '../../assets/data/dangerous_animals.json'
import BackButton from "../PublicPage/BackButton.js"
function TopTenAnimal() {
    return (
        <>
            <BackButton />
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
                    <Col >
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