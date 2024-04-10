import './index.css'
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { useState, useEffect, useContext } from 'react';
import { DescribeFeaturePageContext } from '../index'
import featureData from '../../../assets/data/questions.json'
import axios from 'axios';
import { faL } from '@fortawesome/free-solid-svg-icons';
function FeaturesOption() {
    const { setDescribeSearchData } = useContext(DescribeFeaturePageContext);
    const feature_data_keys = Object.keys(featureData);
    const [feature_data_for_search, setFeatureDateForSearch] = useState([])
    const [describe_feature_list, setDsecribeFeatureList] = useState(['2 legs', 'dark eyes', 'has fur'])
    const [radio_disabled_flag, setRadioDisabledFlag] = useState(false);
    const [search_disabled_flag, setSearchDisabledFlag] = useState(true)
    const [refine_disabled_flag, setRefineDisabledFlag] = useState(true)
    const [include, setInclude] = useState([])
    const [exclude, setExclude] = useState([])

    const describe_feature = feature_data_keys.map(item => {
        return {
            "feature": item,
            "question": featureData[item]
        }
    })

    const describe_feature_data = describe_feature.filter(item => {
        return describe_feature_list.includes(item.feature)
    })

    const radioAnswerHandler = (e, index) => {
        const old_feature_data_for_search = feature_data_for_search;
        let newValue = e.target.value
        old_feature_data_for_search[index] = newValue;
        setFeatureDateForSearch([...old_feature_data_for_search])
        if(old_feature_data_for_search.length == 3){
            old_feature_data_for_search.forEach(item => {
                if (!item) {
                    return;
                }
            })
            setSearchDisabledFlag(false);
            setRefineDisabledFlag(true);
        }
    }


    const searchHandler = (e) => {
        setRadioDisabledFlag(true)
        setSearchDisabledFlag(true);
        setRefineDisabledFlag(false);
        feature_data_for_search.forEach(item => {
            if (item.startsWith('no')) {
                exclude.push(item.split('-')[1])
            } else {
                include.push(item)
            }
        })
        console.log(include, exclude)
        let mock_data = [{ "name": "Anthochaera phrygia", "characteristics": ["has fur", "2 legs", "black body", "yellow patch", "black belly", "yellow patch", "has wings", "upcurved bill", "upcurved bill", "has bill", "black bill", "short bill", "curved bill", "dark eyes", "small eyes", "has tail", "black tail", "medium tail", "forked tail"], 
                "url": "https://lol-animal-images.s3.amazonaws.com/thumbnails/Anthochaera%20phrygia.jpeg?AWSAccessKeyId=ASIAQ3EGSKRIIGQ7VGFE&Signature=oINAMMcrIyC4MHkGE8%2FzSHlaCS8%3D&x-amz-security-token=IQoJb3JpZ2luX2VjEPf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaDmFwLXNvdXRoZWFzdC0yIkYwRAIgBz7QvJPCZlCMsR2fTSvHQLhZoSJM5NbRm0butxiz9V4CIHtdkFEahpuprvOfHtIuvNZFR3E9ICPS%2FZHmoqr%2Boy67KpADCDAQABoMMDU4MjY0Mjc4MDk2IgzSLuLc%2BxqlVYHYzJQq7QLqkUKagt8HQ9MO8hcVI6ReZJhRqa1cDfDhzyDImgw0TgJ2yMdn7K06D6jYSmU%2BRTGmDKXmdjLTOVetpfWqEuVJ1zA1W3FvO50DjXoEwx5c0F9RRq%2Baw%2FnKhXrNYZlODAhzdDgLKa9JCBnJ0CSo9a9atNeziQhvMuz8UUYf2CZ%2BbAAg%2F%2Fgng0719R29LXMlV1HOkmGPXH%2BVOMlyKMYiLv8ce90%2FFLtMoeUJG2BcUfM%2BTkglhsN69I3%2FoAmoTOa6A%2FNlpLY57zK11A32doIMM%2F0mLHE%2FClYcpm0My5%2FhbAkArOdQbW9oPhTSlU%2FAKwxoF3xiPuy3z3gP5oIgQLro7g2Am8tmbUsNlic8vkSmYd4PzWNxIybIRx4F5OuoXSDCr%2BFcCYOW9rwI5m5n9XiO4StqRZtT3T9VM%2B0gzt4%2FXV0x84P3NKbAjWZ5mDWfYnKlUMcSWNIFlQjQUx38InbgYzMcZyVPvi6A0JEv2JRkBDCKx9qwBjqeAcb3XpA4adIEpa7jIOPgaMiTOyaWdMzNxkiy8%2FsbWNxYPuq7N%2BszZMbL9WnByAaKsURcwbp%2FwvS29%2FW8PVBVDHH%2BiuI%2BdBNvQCAOJLJVUu1jq5wOXoLypXtl9AERU2hfEC76%2FHeENQRhizetSIsWNPtFrTAtWnOyXYjuwyZRdxXog124n5s0z8%2BnV68Hupbt4mRvaVq6GEp%2Bws6kyQK1&Expires=1712763291" },
                 { "name": "Aphelocephala leucopsis", "characteristics": ["has fur", "2 legs", "upcurved bill", "upcurved bill", "upcurved bill", "grey belly", "upcurved bill", "upcurved bill", "has wings", "upcurved bill", "upcurved bill", "has bill", "black bill", "short bill", "stout bill", "dark eyes", "small eyes", "has tail", "black tail", "short tail", "upright tail"], "url": "https://lol-animal-images.s3.amazonaws.com/thumbnails/Aphelocephala%20leucopsis.jpeg?AWSAccessKeyId=ASIAQ3EGSKRIIGQ7VGFE&Signature=95FF0op9LULLrLDVKLl02KUA43Y%3D&x-amz-security-token=IQoJb3JpZ2luX2VjEPf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaDmFwLXNvdXRoZWFzdC0yIkYwRAIgBz7QvJPCZlCMsR2fTSvHQLhZoSJM5NbRm0butxiz9V4CIHtdkFEahpuprvOfHtIuvNZFR3E9ICPS%2FZHmoqr%2Boy67KpADCDAQABoMMDU4MjY0Mjc4MDk2IgzSLuLc%2BxqlVYHYzJQq7QLqkUKagt8HQ9MO8hcVI6ReZJhRqa1cDfDhzyDImgw0TgJ2yMdn7K06D6jYSmU%2BRTGmDKXmdjLTOVetpfWqEuVJ1zA1W3FvO50DjXoEwx5c0F9RRq%2Baw%2FnKhXrNYZlODAhzdDgLKa9JCBnJ0CSo9a9atNeziQhvMuz8UUYf2CZ%2BbAAg%2F%2Fgng0719R29LXMlV1HOkmGPXH%2BVOMlyKMYiLv8ce90%2FFLtMoeUJG2BcUfM%2BTkglhsN69I3%2FoAmoTOa6A%2FNlpLY57zK11A32doIMM%2F0mLHE%2FClYcpm0My5%2FhbAkArOdQbW9oPhTSlU%2FAKwxoF3xiPuy3z3gP5oIgQLro7g2Am8tmbUsNlic8vkSmYd4PzWNxIybIRx4F5OuoXSDCr%2BFcCYOW9rwI5m5n9XiO4StqRZtT3T9VM%2B0gzt4%2FXV0x84P3NKbAjWZ5mDWfYnKlUMcSWNIFlQjQUx38InbgYzMcZyVPvi6A0JEv2JRkBDCKx9qwBjqeAcb3XpA4adIEpa7jIOPgaMiTOyaWdMzNxkiy8%2FsbWNxYPuq7N%2BszZMbL9WnByAaKsURcwbp%2FwvS29%2FW8PVBVDHH%2BiuI%2BdBNvQCAOJLJVUu1jq5wOXoLypXtl9AERU2hfEC76%2FHeENQRhizetSIsWNPtFrTAtWnOyXYjuwyZRdxXog124n5s0z8%2BnV68Hupbt4mRvaVq6GEp%2Bws6kyQK1&Expires=1712763291" }]
                 setDescribeSearchData(mock_data)
        // axios.post('https://rqbbtokvt9.execute-api.ap-southeast-2.amazonaws.com/default/searchByDescription', {
        //     'include': inclde,
        //     'exclude': exclude
        // })
        //     .then(response => {
                    // setDescribeSearchData(response.data)
        //         console.log(response)
                
        //     })
        //     .catch(err => {

        //         console.log(err)
                
        //     })
        // const features_btn = document.querySelectorAll('.feature_container>button')
        // features_btn.forEach(item => {
        //     item.setAttribute('disabled', true)
        // })
        // e.target.setAttribute('disabled', true)
        // console.log(e)
    }

    const refineHandler = (e) => {
        setRefineDisabledFlag(true)
        const tem_list = []
        feature_data_keys.forEach(item=>{
            if(!include.concat(exclude).includes(item) && tem_list.length < 3){
                tem_list.push(item)
            }
        })
        setDsecribeFeatureList(tem_list)
        setRadioDisabledFlag(false)
        setFeatureDateForSearch([])
    }
    const clearHandler = (e) => {
        setDsecribeFeatureList(['2 legs', 'dark eyes', 'has fur']);
        setRadioDisabledFlag(false);
        setSearchDisabledFlag(true);
        setRefineDisabledFlag(true);
        setInclude([]);
        setExclude([]);
        setFeatureDateForSearch([])
    }
    useEffect(() => {
        console.log(include, exclude)

    }, [])

    return (
        <>
            <Container id='feature_option_container'>
                <Row>
                    <Col id='option_question' sm={{ span: 10, offset: 1 }} md={{ span: 12, offset: 0 }} lg={{ span: 10, offset: 1 }}>
                        {
                            describe_feature_data.map((item, index) => {
                                return <Row key={index}>
                                    <Col>
                                        <Form >
                                            <div className='option_item'>
                                                <Form.Label>{item.question}</Form.Label>
                                                <div>
                                                    <Form.Check
                                                        inline
                                                        label="Yes"
                                                        name={index}
                                                        type="radio"
                                                        value={item.feature}
                                                        checked={feature_data_for_search[index] === item.feature}
                                                        onChange={(e) => radioAnswerHandler(e, index)}
                                                        disabled={radio_disabled_flag}
                                                    />
                                                    <Form.Check
                                                        name={index}
                                                        inline
                                                        label="No"
                                                        type="radio"
                                                        value={'no-' + item.feature}
                                                        checked={feature_data_for_search[index] === ('no-' + item.feature)}
                                                        onChange={(e) => radioAnswerHandler(e, index)}
                                                        disabled={radio_disabled_flag}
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
                    <Col sm={{ span: 9, offset: 2 }} md={{ span: 7, offset: 3 }} lg={{ span: 5, offset: 4 }} className='operation_container'>
                        <Button disabled={search_disabled_flag} className='home_card_btn' variant="outline-light" onClick={(e) => searchHandler(e)} id='search_btn'>Search</Button>
                        <Button disabled={refine_disabled_flag} className='home_card_btn' variant="outline-light" onClick={(e) => refineHandler(e)}>Refine more</Button>
                        <Button className='home_card_btn' variant="outline-light" onClick={(e) => clearHandler(e)}>Clear all</Button>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default FeaturesOption;