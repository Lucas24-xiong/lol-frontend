import './index.css'
import { Container, Row,Button, Col} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useLocation} from 'react-router-dom';
import axios from 'axios';
import ScrollToTop from '../../ScrollToTop';

function SafetyInfo() {
    let navigate = useNavigate();
    const state = useLocation();
    const [safety_info, setSafetyInfo] = useState("");
    
    useEffect(() => {
      // handle when redirected from animal attack page
      if ('animals_result' in state.state) {
        // console.log(state);
          axios.get("https://q1zo471as6.execute-api.ap-southeast-2.amazonaws.com/default/getAnimal", {params: {
              "name":state.state['animals_result']}
    })
    .then((response) => {
      if (response.data.message) throw response.data.message;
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
    };

    // process safety information to display
    function msg_processing(msg) {
      // return array of strings
      const msgArray = msg.split("-");
      let final_msg_obj = new Object();
      let final_msg_arr = [];
      let index = 0;

      msgArray.forEach((str) => {

        final_msg_obj[index] = str;
        index += 1;
      });

    // check length of message
    if (Object.keys(final_msg_obj).length == 5) {
      const lastMsgArr = final_msg_obj[4].split(".");

      index = 4;
      lastMsgArr.forEach((str) => {
        // don't save the last message
        if (index === 6) {
          return;
        }

        final_msg_obj[index] = str;
        index += 1;
      });
    
    }
      final_msg_arr.push(final_msg_obj);
      return final_msg_arr;
    };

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
                    // console.log(result.state);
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
      <>
        <ScrollToTop />
        <Container>
            <Row >
              <Col>
                <div class="top_text">
                  <img alt="" src="/asset/layout_img/top_text_container.png" style={{height:'200px'}}/>
                    <div style={{color: '#2B2038'}}>
                      Steps to do after an attack.
                    </div>
                </div>
              </Col>
            </Row>
            <Row>
              <Col id='ani_desc_fetures_text'> 
                <ul>
                  {msg_processing(safety_info).map((obj) => (
                    <li>
                      {obj[0]}<br /><br/>
                      &emsp;&emsp;{'- ' + obj[1]}<br />
                      &emsp;&emsp;{'- ' + obj[2]}<br />
                      &emsp;&emsp;{'- ' + obj[3]}<br />
                      &emsp;&emsp;{'- ' + obj[4]}<br />                      
                      &emsp;&emsp;{(obj.hasOwnProperty(5) && obj[5].includes('Please note')) ? '- ' + obj[5].slice(7) + '.': '- ' + obj[5]}<br />
                      &emsp;&emsp;{obj.hasOwnProperty(6) ? '- ' + obj[6]: ''}<br />

                      <div id='hosp_btn'>
                        <Button variant='success' onClick={getHospitalInfoHandler} >
                          FIND NEARBY HOSPITALS
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </Col>
            </Row>
        </Container>
        </>
    )
}
export default SafetyInfo;