import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import AnimalCard from "../PublicPage/AnimalCard";
import { v4 as uuidv4 } from 'uuid';


function NameSearchResult() {
    const { state } = useLocation()
    return (
        <>
            <Container>
                <Row style={{ display: state.state_origin === "fallback" ? "block" : "none" }}>
                    <h2 style={{ color: 'white', textAlign: 'center' }}>
                        Sorry, we were unable to identify the exact animal in your picture.
                        We believe it is a {state.class}. Is it any of the ones below?
                    </h2>
                </Row>
                <Row className='result_ani_img' xl={4} lg={4} md={4} xs={2}>
                    {state.animals_result.map((item, index) => {
                        return <>
                            <AnimalCard item={item} key={`${index}-` + uuidv4()} />
                        </>
                    })}
                </Row>
            </Container>
        </>
    )
}
export default NameSearchResult;