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
        
        return crd.latitude
        console.log("Your current position is:");
        console.log(`Latitude : ${crd.latitude}`);
        console.log(`Longitude: ${crd.longitude}`);
        console.log(`More or less ${crd.accuracy} meters.`);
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
                    let lat,lon = navigator.geolocation.getCurrentPosition(success);
                    console.log(lat)
                    console.log(result.state);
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
        navigate('/hospital-info');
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