import { useLocation} from 'react-router-dom';
import axios from 'axios';

function HospitalInfo() {
    const {state} = useLocation();
    const curr_lat = state.lat;
    const curr_lon = state.lon;

    axios.get("https://j43ocsu6yi.execute-api.ap-southeast-2.amazonaws.com/default/getSafe", {params: {
        "lat": curr_lat,
        "lon": curr_lon}
      })
      .then((response) => {
        console.log(response);
      }, (error) => {
        console.log(error);
      });

    return (
       <div class='text'>This is hospital info pag!</div>

    )
}
export default HospitalInfo;