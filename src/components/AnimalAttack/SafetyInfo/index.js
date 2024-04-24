import './index.css'
import { Container, Row,Button} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function SafetyInfo() {
    let navigate = useNavigate();
    // let current_lat;
    // let current_lon;
    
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