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
      // handle when redirected from animal attack page
      if ('animals_result' in state.state) {
        console.log(state);
          axios.get("https://q1zo471as6.execute-api.ap-southeast-2.amazonaws.com/default/getAnimal", {params: {
              "name":state.state['animals_result']}
    })
    .then((response) => {
      if (response.data.message) throw response.data.message;
      console.log(response.data.safety_info);
      setSafetyInfo(response.data.safety_info);
    }, (error) => {
      console.log(error);
    })
    // handle when redirected from description page
  } else {
    console.log(state);
    axios.get("https://q1zo471as6.execute-api.ap-southeast-2.amazonaws.com/default/getAnimal", {params: {
              "name":state.state['ani_name']}
  })
  .then((response) => {
    if (response.data.message) throw response.data.message;
    console.log(response.data.safety_info);
    setSafetyInfo(response.data.safety_info);
  }, (error) => {
    console.log(error);
  })
  }
}, []);
    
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

    return (
        <Container>
            <Row>
            <Col > 
              <div className='text' id='ani_desc_fetures_text'>
                {safety_info}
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