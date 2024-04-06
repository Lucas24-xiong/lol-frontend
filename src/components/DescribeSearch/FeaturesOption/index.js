import './index.css'
import { Container, Row, Col, Button } from "react-bootstrap";
import { useState, useEffect } from 'react';

function FeaturesOption() {
    // const first_feature_list = ['2 legs', '4 legs', '6 legs']
    // const second_feature_list = ['Fury', 'Not Furry']
    // const third_feature_list = ['Black', 'Brown']
    const inial_first_feature_list = ['2 legs', '4 legs', '6 legs']
    const inial_second_feature_list = ['Furry', 'Not Furry']
    const inial_third_feature_list = ['Black', 'Brown']

    const [first_feature_list, setFirstFeatureList] = useState(inial_first_feature_list);
    const [second_feature_list, setSecondFeatureList] = useState(inial_second_feature_list);
    const [third_feature_list, setThirdFeatureList] = useState(inial_third_feature_list);
    const feature_list = [first_feature_list, second_feature_list, third_feature_list]
    const [firstFeature, setFirstFeature] = useState('');
    const [secondFeature, setSecondFeature] = useState('');
    const [thirdFeature, setThirdFeature] = useState('');
    const requset_feature_list = []

    const handlerClickFeature = (e, flag) => {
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


    const searchHandler = (e) => {
        const features_btn = document.querySelectorAll('.feature_container>button')
        features_btn.forEach(item => {
            item.setAttribute('disabled', true)
        })
        e.target.setAttribute('disabled', true)
        console.log(e)
    }
    const refineHandler = (e) => {
        setFirstFeatureList(['w', 'gg', 'lla'])
        setSecondFeatureList(['z', 'w', 'lld'])
        setThirdFeatureList(['w', 'd', 'llv'])
        const features_btn = document.querySelectorAll('.feature_container>button')
        features_btn.forEach(item => {
            item.removeAttribute('disabled')
        })
        let search_btn = document.getElementById('search_btn')
        search_btn.removeAttribute('disabled')
    }
    const clearHandler = (e) => {
        setFirstFeature('');
        setSecondFeature('');
        setThirdFeature('');
        setFirstFeatureList(inial_first_feature_list)
        setSecondFeatureList(inial_second_feature_list)
        setThirdFeatureList(inial_third_feature_list)
        const features_btn = document.querySelectorAll('.feature_container>button')
        features_btn.forEach(item => {
            item.removeAttribute('disabled')
        })

        console.log("clear")
    }
    useEffect(() => {

    }, [firstFeature, secondFeature, thirdFeature])
    return (
        <>
            <Container id='feature_option_container'>
                <Row className='justify-content-lg-start justify-content-around' style={{ position: 'relative', height: '100%' }}>
                    <Col sm={9} md={{ span: 7, offset: 0 }} lg={{ span: 5, offset: 1 }} style={{ marginTop: '20px' }}>
                        {
                            feature_list.map((items, index) => {
                                return <Row className='option_container' key={index}>
                                    <Col className='feature_container'>
                                        {items.map((item, itemIndex) => {
                                            return <Button variant="outline-light" onClick={(e) => handlerClickFeature(e, index)} key={itemIndex}
                                                className={((item == firstFeature && index == 0) || (item == secondFeature && index == 1) || (item == thirdFeature && index == 2)) ? 'btn_feature' : ''}>
                                                {item}
                                            </Button>
                                        })}
                                    </Col>
                                </Row>
                            })
                        }
                    </Col>
                    <Col sm={9} md={{ span: 7, offset: 0 }} lg={{ span: 5, offset: 0 }} className=' justify-content-around operation_container'>
                        <Button className='home_card_btn' variant="outline-light" onClick={(e) => searchHandler(e)} id='search_btn'>Search</Button>
                        <Button className='home_card_btn' variant="outline-light" onClick={(e) => refineHandler(e)}>Refine more</Button>
                        <Button className='home_card_btn' variant="outline-light" onClick={(e) => clearHandler(e)}>Clear all</Button>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default FeaturesOption;