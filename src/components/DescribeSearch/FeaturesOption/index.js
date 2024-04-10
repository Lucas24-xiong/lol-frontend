import './index.css'
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { useState, useEffect, useContext } from 'react';
import { DescribeFeaturePageContext } from '../index'
import featureData from '../../../assets/data/questions.json'
function FeaturesOption() {
    const feature_data_keys = Object.keys(featureData);

    // const { setDescribeSearchData } = useContext(DescribeFeaturePageContext);


    // const [firstFeature, setFirstFeature] = useState('');
    // const [secondFeature, setSecondFeature] = useState('');
    // const [thirdFeature, setThirdFeature] = useState('');

    const inclde = [];
    const exclede = [];
    
    // const describe_question_list = ['Does it have 2 legs?', 'Does it have dark eyes?', 'Does it have fur?'];
    
    // const second_three_feature = [];
    // const second_three_question = [];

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
        const describe_feature = feature_data_keys.map(item=>{
            return {
                "feature":item,
                "question":featureData[item]
            }
        })
        const describe_feature_list = ['2 legs', 'dark eyes', 'has fur'];
        const hha = describe_feature.filter(item=>{
            return describe_feature_list.includes(item.feature)
        })
        console.log(hha)
    }, [])

    return (
        <>
            <Container id='feature_option_container'>
                <Row>
                    <Col id='option_question' sm={{ span: 10, offset: 1 }} md={{ span: 12, offset: 0 }} lg={{ span: 10, offset: 1 }}>
                        {
                            [].map((item, index) => {
                                return <Row key={index}>
                                    <Col>
                                        <Form >
                                            <div className='option_item'>
                                                <Form.Label>{item}</Form.Label>
                                                <div>
                                                    <Form.Check
                                                        inline
                                                        label="Yes"
                                                        name={index}
                                                        type="radio"
                                                        // value={}
                                                    />
                                                    <Form.Check
                                                        name={index}
                                                        inline
                                                        label="No"
                                                        type="radio"
                                                    />
                                                </div>
                                            </div>
                                        </Form>
                                    </Col>
                                </Row>
                            })
                        }
                    </Col>
                </Row>
                <Row>
                    <Col sm={{span:9, offset:2}} md={{ span: 7, offset: 3 }} lg={{ span: 5, offset: 4 }} className='operation_container'>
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