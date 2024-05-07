import './index.css'
import { Container, Row, Col, Button, Form, Alert } from "react-bootstrap";
import { useState, useContext } from 'react';
import { DescribeFeaturePageContext } from '../index'
import featureData from '../../../assets/data/questions.json'
import axios from 'axios';
function FeaturesOption() {
    const { setDescribeSearchData } = useContext(DescribeFeaturePageContext);  //get data from context
    const feature_data_keys = Object.keys(featureData);  // get object all keys
    const [respons_feature_data, setResponsFeatureData] = useState(feature_data_keys)  //store response data of features
    const [feature_data_for_search, setFeatureDateForSearch] = useState([])  // store the features of user selected
    const [describe_feature_list, setDsecribeFeatureList] = useState(['2 legs', 'dark eyes', 'has fur'])  // initial features data for questions
    // store the disabled property for radio, search, refine, clear button
    const [radio_disabled_flag, setRadioDisabledFlag] = useState(false);  
    const [search_disabled_flag, setSearchDisabledFlag] = useState(true)
    const [refine_disabled_flag, setRefineDisabledFlag] = useState(true)
    // store the user selected feature data
    const [include, setInclude] = useState([])
    const [exclude, setExclude] = useState([])
    // for storing error message
    const [alertMessage, setAlertMessage] = useState("")

    // selected features list
    const [selected_feature, setSelectedFeature] = useState([])

    // process the json data to proper structure
    const describe_feature = feature_data_keys.map(item => {
        return {
            "feature": item,
            "question": featureData[item]
        }
    })

    // filter data to display
    const describe_feature_data = describe_feature.filter(item => {
        return describe_feature_list.includes(item.feature)
    })

    // click radio
    const radioAnswerHandler = (e, index) => {
        // tem store the old data 
        const old_feature_data_for_search = feature_data_for_search;
        let newValue = e.target.value   // get the user selected option
        old_feature_data_for_search[index] = newValue;
        setFeatureDateForSearch([...old_feature_data_for_search])  // reset feature_data_for_search
        //confirm user answered all question
        if (old_feature_data_for_search.length === describe_feature_list.length) {
            for (let index = 0; index < old_feature_data_for_search.length; index++) {
                if (!old_feature_data_for_search[index]) {
                    return;
                }
            }
            setSearchDisabledFlag(false);
            setRefineDisabledFlag(true);
        }
    }

    // search button clicked
    const searchHandler = () => {
        // disabled radio and searchbutton and undisabled refine button
        setRadioDisabledFlag(true)
        setSearchDisabledFlag(true);
        setRefineDisabledFlag(false);
        // distinguish user answer
        feature_data_for_search.forEach(item => {
            if (item.startsWith('no-')) {
                exclude.push(item.split('-')[1])
            } else {
                include.push(item)
            }
        })
        // send request
        axios.post('https://rqbbtokvt9.execute-api.ap-southeast-2.amazonaws.com/default/searchByDescription', {
            'include': include,
            'exclude': exclude
        })
            .then(response => {
                // process response data
                if (!response.data[0]) throw response.data.message;
                setDescribeSearchData(response.data)
                const tem_feature_list = []
                // contact array and keep unique for the response features
                response.data.forEach(data_item => {
                    data_item.characteristics.forEach(item => {
                        if (!tem_feature_list.includes(item)) {
                            tem_feature_list.push(item)
                        }
                    })
                })
                setResponsFeatureData(tem_feature_list)
            })
            .catch(err => {
                // alert(err)
                setAlertMessage(err);
                clearHandler()
            })
    }

    // Handle alert dismissal
    const handleAlertDismiss = () => {
        setAlertMessage(""); // Clear the alert message when dismissed
    };

    // click refine button 
    const refineHandler = () => {
        setRefineDisabledFlag(true)
        const tem_list = []
        // process the logical when number of features less than 3
        respons_feature_data.forEach(item => {
            if (!include.concat(exclude).includes(item) && tem_list.length < 3) {
                tem_list.push(item)
            }
        })
        // when feature all are displayed
        if (tem_list.length === 0) {
            alert("No more features to refine!")
            return;
        }
        setDsecribeFeatureList(tem_list)
        setRadioDisabledFlag(false)
        setFeatureDateForSearch([])
        const tem_selected_feature = describe_feature_data.map((item,index)=>{
            return{
                ...item,
                answer:feature_data_for_search[index]
            }
        })
        setSelectedFeature([...selected_feature,...tem_selected_feature])
    }

    // click clear all button reset the display type
    const clearHandler = () => {
        setDsecribeFeatureList(['2 legs', 'dark eyes', 'has fur']);
        setRadioDisabledFlag(false);
        setSearchDisabledFlag(true);
        setRefineDisabledFlag(true);
        setInclude([]);
        setExclude([]);
        setFeatureDateForSearch([])
        setDescribeSearchData([])
        setSelectedFeature([])
    }

    return (
        <>
            <Container id='feature_option_container'>
                <Row>
                <div style={{position:'relative', margin: 'auto' , width: '180px'}}>
                                    {alertMessage && ( // Ensure the alert is displayed when alertMessage has content
                                        <Alert
                                            id="search_name_alter"
                                            dismissible
                                            variant="danger"
                                            onClose={handleAlertDismiss} // Dismiss the alert on user action
                                            // style={{marginTop: '10px' }} // Optional styling for better visibility
                                        >
                                            {alertMessage}
                                        </Alert>
                                    )}
                </div>
                </Row>
                <Row>
                    <Col id='option_question' sm={{ span: 10, offset: 1 }} md={{ span: 12, offset: 0 }} lg={{ span: 10, offset: 1 }}>
                        {
                            selected_feature.map((item, index) => {
                                return <Row key={index} className='feature_box'>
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
                                                        checked={item.feature===item.answer}
                                                        onChange={(e) => radioAnswerHandler(e, index)}
                                                        disabled
                                                    />
                                                    <Form.Check
                                                        name={index}
                                                        inline
                                                        label="No"
                                                        type="radio"
                                                        value={'no-' + item.feature}
                                                        checked={'no-' + item.feature===item.answer}
                                                        onChange={(e) => radioAnswerHandler(e, index)}
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                        </Form>
                                    </Col>
                                </Row>
                            })
                        }
                        <br />
                        {
                            describe_feature_data.map((item, index) => {
                                return <Row key={index} >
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
                        <Button disabled={search_disabled_flag} className='home_card_btn' variant="outline-light" onClick={searchHandler} id='search_btn'>Search</Button>
                        <Button disabled={refine_disabled_flag} className='home_card_btn' variant="outline-light" onClick={refineHandler}>Refine more</Button>
                        <Button className='home_card_btn' variant="outline-light" onClick={clearHandler}>Clear all</Button>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <div className='mid_text'>
                        Meet Your Local Wildlife VIPs! These critters are your top contenders for the animal you just spotted!
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default FeaturesOption;