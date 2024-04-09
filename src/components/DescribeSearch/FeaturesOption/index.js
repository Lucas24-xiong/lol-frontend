import './index.css'
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { useState, useEffect, useContext } from 'react';
import { DescribeFeaturePageContext } from '../index'
import featureData from '../../../assets/data/questions.json'
function FeaturesOption() {
    const feature_data_keys = Object.keys(FeaturesOption);

    // const { setDescribeSearchData } = useContext(DescribeFeaturePageContext);


    // const [firstFeature, setFirstFeature] = useState('');
    // const [secondFeature, setSecondFeature] = useState('');
    // const [thirdFeature, setThirdFeature] = useState('');

    // const [fourthFeature, setFourthFeature] = useState('');
    // const [fifthFeature, setFifthFeature] = useState('');
    // const [sixthFeature, setSixthFeature] = useState('');

    const inclde = [];
    const exclede = [];
    const first_three_feature = ['2 legs', 'dark eyes', 'has fur'];
    const first_three_question = ['Does it have 2 legs?', 'Does it have dark eyes?', 'Does it have fur?'];
    const second_three_feature = [];
    const second_three_question = [];

    const findQuestionByKey = (feature_list, question_list) => {
        feature_list.forEach(item => {
            question_list.push(featureData[item])
        })
    }

    const searchHandler = (e) => {
        console.log(featureData)
        // const features_btn = document.querySelectorAll('.feature_container>button')
        // features_btn.forEach(item => {
        //     item.setAttribute('disabled', true)
        // })
        // e.target.setAttribute('disabled', true)
        // console.log(e)
    }
    const refineHandler = (e) => {
        // setFirstFeatureList(['w', 'gg', 'lla'])
        // setSecondFeatureList(['z', 'w', 'lld'])
        // setThirdFeatureList(['w', 'd', 'llv'])
        // const features_btn = document.querySelectorAll('.feature_container>button')
        // features_btn.forEach(item => {
        //     item.removeAttribute('disabled')
        // })
        // let search_btn = document.getElementById('search_btn')
        // search_btn.removeAttribute('disabled')
    }
    const clearHandler = (e) => {
        // setFirstFeature('');
        // setSecondFeature('');
        // setThirdFeature('');
        // setFirstFeatureList(inial_first_feature_list)
        // setSecondFeatureList(inial_second_feature_list)
        // setThirdFeatureList(inial_third_feature_list)
        // const features_btn = document.querySelectorAll('.feature_container>button')
        // features_btn.forEach(item => {
        //     item.removeAttribute('disabled')
        // })

        // console.log("clear")
    }
    useEffect(() => {
        // findQuestionByKey(first_three_feature, first_three_question);
        console.log(first_three_question)
    }, [])

    return (
        <>
            <Container id='feature_option_container'>
                {/* <Row className='justify-content-lg-start justify-content-around' style={{ position: 'relative', height: '100%' }}>
                    <Col sm={9} md={{ span: 7, offset: 0 }} lg={{ span: 5, offset: 1 }} style={{ marginTop: '20px' }}>
                        {
                            feature_list.map((items, index) => {
                                return <Row className='option_container' key={index}>
                                    <Col className='feature_container'>
                                        {items.map((item, itemIndex) => {
                                            return <Button variant="outline-light"  key={itemIndex}
                                                className={((item == firstFeature && index == 0) || (item == secondFeature && index == 1) || (item == thirdFeature && index == 2)) ? 'btn_feature' : ''}>
                                                {item}
                                            </Button>
                                        })}
                                    </Col>
                                </Row>
                            })
                        }
                    </Col>
                    
                </Row> */}
                <Row className='justify-content-lg-start justify-content-around' style={{ position: 'relative', height: '100%' }}>
                    <Col sm={9} md={{ span: 7, offset: 0 }} lg={{ span: 5, offset: 1 }} style={{ marginTop: '20px', color:'white' }}>

                        {
                            first_three_question.map((item, index) => {
                                return <Row key={index}>
                                    <Col>
                                        <Form>
                                            <div className='option_item'>
                                                <Form.Label>{item}</Form.Label>
                                                <Form.Check
                                                    inline
                                                    label="Yes"
                                                    name={index}
                                                    type="radio"
                                                />
                                                <Form.Check
                                                    name={index}
                                                    inline
                                                    label="No"
                                                    type="radio"
                                                />
                                            </div>
                                        </Form>
                                    </Col>
                                </Row>
                            })
                        }
                        {
                            first_three_question.map((item, index) => {
                                return <Row key={index}>
                                    <Col>
                                        <Form>
                                            <div className='option_item'>
                                                <Form.Label >{item}</Form.Label>
                                                <Form.Check
                                                    inline
                                                    label="Yes"
                                                    name={index}
                                                    type="radio"
                                                />
                                                <Form.Check
                                                    name={index}
                                                    inline
                                                    label="No"
                                                    type="radio"
                                                />
                                            </div>
                                        </Form>
                                    </Col>
                                </Row>
                            })
                        }


                    </Col>
                    <Col sm={9} md={{ span: 7, offset: 0 }} lg={{ span: 5, offset: 0 }} className='operation_container'>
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