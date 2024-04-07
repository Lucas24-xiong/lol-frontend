import './index.css'
import { Container, Col, Row, Form, Button } from "react-bootstrap";
import BottomImg from '../../PublicPage/BottomImg';
import {useParams} from "react-router-dom"
function MapSearchResult() {
    let { postcode } = useParams();
    console.log(postcode)
    return (
        <>
            <Container>
                map
            </Container>
            <BottomImg />
        </>
    )
}
export default MapSearchResult;