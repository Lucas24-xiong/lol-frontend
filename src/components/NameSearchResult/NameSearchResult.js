import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import AnimalCard from "../PublicPage/AnimalCard";


function NameSearchResult() {
    const { state } = useLocation()
    return (
        <>
            <Container style={{ height: '100vh', border: '1px solid #acc0c6', overflow: 'auto' }}>
                <Row className='result_ani_img' xl={4} lg={4} md={4} xs={2}>
                    {state.animals_result.map((item, index) => {
                        return <>
                            <AnimalCard item={item} key={index} />
                        </>
                    })}
                </Row>
            </Container>
        </>
    )
}
export default NameSearchResult;