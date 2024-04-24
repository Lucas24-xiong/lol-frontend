import './index.css'
import { Container, Row,Button, Col} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useLocation} from 'react-router-dom';
import axios from 'axios';

function SafetyInfo() {
    let navigate = useNavigate();
    const state = useLocation();
    const [safety_info, setSafetyInfo] = useState("");
    
    useEffect(() => {
      if (state.pathname == '/safety-info') {
          axios.get("https://q1zo471as6.execute-api.ap-southeast-2.amazonaws.com/default/getAnimal", {params: {
              "name":state.state['animals_result'][0]['common_name']}
    })
    .then((response) => {
      if (response.data.message) throw response.data.message;
      console.log(response.data.safety_info);
      // setAnimalName(response.data);
    }, (error) => {
      console.log(error);
    })
  }
  }
  , []);
    
    var options = {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      };

    function success(pos) {
        var crd = pos.coords;
        
        // navigate to hospital info page and pass current pos coords
        navigate('/hospital-info', {state: {lat: crd.latitude, lon: crd.longitude}});
    }
      
    function errors(err) {
        console.warn(`ERROR(${err.code}): ${err.message}`);
    }

    const getHospitalInfoHandler= () => {
        if (navigator.geolocation) {
            navigator.permissions
              .query({ name: "geolocation" })
              .then(function (result) {
                if (result.state === "granted") {
                    navigator.geolocation.getCurrentPosition(success, errors, options);
                    // console.log(lat)
                    // console.log(result.state); 
                  //If granted then you can directly call your function here
                } else if (result.state === "prompt") {
                    navigator.geolocation.getCurrentPosition(success, errors, options);
                    console.log(result.state);
                } else if (result.state === "denied") {
                  //If denied then you have to show instructions to enable location
                }
                result.onchange = function () {
                  console.log(result.state);
                };
              });
          } else {
            alert("Sorry Not available!");
          }
    }

    const general_safety_msg = `We are constantly adding new information in our site but unfortunately we don't have specific
                                safety information pertaining to the animal you have encountered. Here are some general safety tips
                                that you can follow. 
                                If it's safe for you to do so, take a picture of the animal that attacked you.
                                Try to get a safe distance from the animal.
                                If you have a wound, be sure to keep it clean. 
                                If you are experiencing any of the
                                following symptoms:
                                1. Rash 
                                2. Difficulty breathing
                                3. Intense pain at bite site
                                4. Vomiting
                                5. Lightheadedness/Dizziness
                                then please contact or make your way to the nearest hospital. You can access details of the nearest hospitals
                                by clicking the button below but you need to enable Locations in the popup or manually in the settings.`

    // if safety_info string is empty, then display a generic message
    const displayString = safety_info == "" ? general_safety_msg : safety_info;

    return (
        <Container>
            <Row>
            <Col id='ani_desc_fetures_text'> 
              <div class='text'>
                {displayString}
              </div>
            </Col>
            </Row>
            <Row>
                <div id='hosp_btn'>
                    <Button variant='success' onClick={getHospitalInfoHandler} >
                        FIND NEARBY HOSPITALS
                    </Button>
                </div>
            </Row>
        </Container>
    )
}
export default SafetyInfo;