import { useLocation} from 'react-router-dom';
import React, {Component, useState, useEffect} from 'react';
import axios from 'axios';
import './index.css'
import { Container, Row, Col} from 'react-bootstrap';
import BottomImg from '../../PublicPage/BottomImg';


function HospitalInfo() {
    const {state} = useLocation();
    const [hospital_info, setHospitalInfo] = useState([]);
    console.log(hospital_info)
    useEffect(() => {
        if (state.lat && state.lon) {
            axios.get("https://j43ocsu6yi.execute-api.ap-southeast-2.amazonaws.com/default/getSafe", {params: {
                "lat": state.lat,
                "lon": state.lon}
      })
      .then((response) => {
        if (response.data.message) throw response.data.message;
        setHospitalInfo(response.data);
      }, (error) => {
        console.log(error);
      })
    }
    }
    , []);


    return (
        <>
        <Container id="search_result_container">
        <Row>
            <Col id='ani_desc_fetures_text'> 
            <ol type="1">
                {hospital_info.map((obj) => (
                    <li key={obj.name}>
                        <strong>Name:</strong> {obj.name} <br />
                        <strong>Contact:</strong> {obj.contact} <br />
                        <strong>Sector:</strong> {obj.sector} <br />
                        <strong>Distance:</strong> {obj.distance.toFixed(2) + ' km'}
                    </li>
                ))}
            </ol>
            </Col>
        </Row>
    </Container>
    {/* <BottomImg /> */}
    </>
    )
}
export default HospitalInfo;