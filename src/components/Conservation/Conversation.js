import { Container, Row, Col } from 'react-bootstrap';
import './index.css'
import ImgCard from './ImgCard';
import DescCard from './DescCard';
function Conversation() {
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
                <Row>
                    <div className='conservation_card'>
                        <ImgCard />
                        <DescCard />
                    </div>
                    <div className='conservation_card'>
                        
                        <DescCard />
                        <ImgCard />
                    </div>

                </Row>
            </Container>

        </>
    )
}
export default Conversation;