import './index.css'
import { Container, Row, Col } from 'react-bootstrap';
import { useContext } from "react";
import { DescribeFeaturePageContext } from '../index'
import AnimalCard from '../../PublicPage/AnimalCard';
import FloatingUpButton from 'src/components/FloatingUpButton';

function DescSearchResult() {
    const { describeSearchData } = useContext(DescribeFeaturePageContext);
    const animal_list = describeSearchData;
    return (
        <>
            <Container>

                <Row>
                    {
                        animal_list.length > 0 ? <Col>
                            <div className='mid_text'>
                                These animals below have a higher chance of being the animal you encountered!
                            </div>
                        </Col> : <Col></Col>
                    }
                </Row>
                <Row className='result_ani_img' xl={4} lg={4} md={4} xs={2} >
                    {
                        animal_list.map((item, index) => {
                            return <AnimalCard item={item} key={index} />
                        })
                    }
                <FloatingUpButton />
                </Row>
            </Container>
        </>
    )
}
export default DescSearchResult;