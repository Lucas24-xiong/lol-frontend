import './index.css'
import { Container, Row, Col, Button } from "react-bootstrap";
import { useState, useEffect } from 'react';

function FeaturesOption() {
    const first_feature_list = ['2 legs', '4 legs', '6 legs']
    const second_feature_list = ['Fury', 'Not Furry']
    const third_feature_list = ['Black', 'Brown']
    const feature_list = [first_feature_list, second_feature_list, third_feature_list]
    const [firstFeature, setFirstFeature] = useState('');
    const [secondFeature, setSecondFeature] = useState('');
    const [thirdFeature, setThirdFeature] = useState('');

    const handlerClickFeature = (e, flag) => {
        console.log(e, flag)
        switch (flag) {
            case 0:
                setFirstFeature(e.target.innerText);
                return;
            case 1:
                setSecondFeature(e.target.innerText);
                return;
            case 2:
                setThirdFeature(e.target.innerText);
                return;
            default:
                return;
        }
    }
    useEffect(() => {
        // console.log(firstFeature)
    }, [firstFeature, secondFeature, thirdFeature])
    return (
        <>
            <Container >
                <Row>
                    <Col sm={7} md={{ span: 6, offset: 1 }} lg={{ span: 5, offset: 1 }} style={{ marginTop: '20px' }}>
                        {
                            feature_list.map((items, index) => {
                                return <Row className='option_container' key={index}>
                                    <Col className='feature_container'>
                                        {items.map((item, itemIndex) => {
                                            return <Button variant="outline-light" onClick={(e) => handlerClickFeature(e, index)} key={itemIndex}
                                                className={(item == firstFeature || item == secondFeature || item == thirdFeature) ? 'btn btn-outline-light btn_feature' : 'btn btn-outline-light'}>
                                                {item}
                                            </Button>
                                        })}
                                    </Col>
                                </Row>
                            })
                        }
                    </Col>
                    <Col>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default FeaturesOption;