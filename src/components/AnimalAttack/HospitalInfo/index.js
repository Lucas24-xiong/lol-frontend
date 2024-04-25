import { useLocation} from 'react-router-dom';
import React, {Component, useState, useEffect} from 'react';
import axios from 'axios';
import './index.css'
import { Container, Row, Col} from 'react-bootstrap';
import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";


function HospitalInfo() {
    const {state} = useLocation();
    const [hospital_info, setHospitalInfo] = useState([]);
    // console.log(hospital_info,state)



    useEffect(() => {
        if (state.lat && state.lon) {
            axios.get("https://j43ocsu6yi.execute-api.ap-southeast-2.amazonaws.com/default/getSafe", {params: {
                "lat": state.lat,
                "lon": state.lon}
      })
      .then((response) => {
        // console.log(response)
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
            <ol type="1" >
                {hospital_info.map((obj) => (
                    <li key={obj.name} style={{width:'60%'}}>
                        <strong>Name:</strong> {obj.name} <br />
                        <strong>Contact:</strong> {obj.contact} <br />
                        <strong>Sector:</strong> {obj.sector === 'pub' ? "Public" : "Private"} <br />
                        <strong>Distance:</strong> {obj.distance.toFixed(2) + ' km'} <br/>
                        {/* <strong>Navigate: &nbsp;<button onClick={navigateToHospital} style={{border:'none'}}><FontAwesomeIcon icon={faLocationDot} flip style={{color:'red'}} /></button> </strong> */}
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