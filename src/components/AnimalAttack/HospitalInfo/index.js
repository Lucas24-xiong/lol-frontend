import { useLocation} from 'react-router-dom';
import React, {Component, useState, useEffect} from 'react';
import axios from 'axios';
import './index.css'
import { Container, Row, Col} from 'react-bootstrap';
import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import ScrollToTop from '../../ScrollToTop';


function HospitalInfo() {
    const {state} = useLocation();
    const [hospital_info, setHospitalInfo] = useState([]);
    // console.log(hospital_info,state)

    const data = {'lon': state.lon,
                  'lat': state.lat};


    useEffect(() => {
        if (state.lat && state.lon) {
            // console.log(state.lat);
            // console.log(state.lon);
            axios.post("https://j43ocsu6yi.execute-api.ap-southeast-2.amazonaws.com/default/getSafe", data)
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

    function gmap_gen(name) {
        let name_arr = name.split(' ');
        let query = ''

        name_arr.forEach(wrd => {           
            if (wrd.includes('[')) {
                return
            } else {
                query += wrd + '+'
            }
        });

        // splice last '+' sign
        return query.slice(0, query.length - 1);
    }


    return (
        <>
        <ScrollToTop />
        <Container id="search_result_container">
        <Row >
            <Col>
                <div className="top_text">
                    <img alt="" src="/asset/layout_img/top_text_container.png" />
                    <div style={{color: '#2B2038'}}>
                        Nearby hospitals based on your location!
                    </div>
                </div>
            </Col>
        </Row>
        <Row>
            <Col id='ani_desc_fetures_text'> 
            <ol type="1" >
                {hospital_info.map((obj) => (
                    <li key={obj.name} style={{width:'60%'}}>
                        <strong>Name:</strong> {obj.name} <br />
                        <strong>Contact:</strong> {obj.contact} <br />
                        <strong>Sector:</strong> {obj.sector === 'pub' ? "Public" : "Private"} <br />
                        <strong>Distance:</strong> {obj.distance.toFixed(2) + ' km'} <br/>
                        <div style={{marginTop: '20px'}}>
                            Please click <a href={'https://www.google.com/maps?q=' + gmap_gen(obj.name)}  target='_blank'>here</a> to open Google Maps for this location.
                        </div>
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