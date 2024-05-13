import { Container, Row, Col } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import './index.css'

import "./index.css"
function References() {
    return (
        <>
            <Container id="img_search_container">
                <Row >
                    <Col>
                        <div className="top_text">
                            <img alt="" src="/asset/layout_img/top_text_container.png" style={{ height: '200px' }} />
                            <div>
                                References
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col>

                        <div className='body_text'>
                            <ol type="1">
                                <li>
                                    “How It Works”, iNaturalist. Accessed Mar. 13, 2024. [Online]. Available: <br />
                                    <a href="https://inaturalist.org" target="_blank">https://inaturalist.org</a>
                                </li>
                                <li>
                                    “Threatened Species and Ecological Communities of National Environmental Significance“, <br />
                                    Australian Government Department of Climate Change, Energy, the Environment and Water. <br />
                                    Accessed Mar. 18, 2024. [Online]. Available: <br />
                                    <a href="https://data.gov.au/dataset/ds-dga-ae652011-f39e-4c6c-91b8-1dc2d2dfee8f/details?q=threatened" target="_blank">
                                        https://data.gov.au/dataset/ds-dga-ae652011-f39e-4c6c-91b8-1dc2d2dfee8f/details?q=threatened
                                    </a>
                                </li>
                                <li>
                                    “VIC Suburb/Locality Boundaries - Geoscape Administrative Boundaries”, Australian Government. <br />
                                    Accessed Apr. 16, 2024. [Online]. Available: <br />
                                    <a href="https://data.gov.au/dataset/ds-dga-af33dd8c-0534-4e18-9245-fc64440f742e/details" target="_blank">
                                        https://data.gov.au/dataset/ds-dga-af33dd8c-0534-4e18-9245-fc64440f742e/details
                                    </a>
                                </li>
                                <li>
                                    “Public hospitals in Victoria”, Department of Health. Accessed Apr. 19, 2024. [Online]. Available: <br />
                                    <a href="https://www.health.vic.gov.au/hospitals-and-health-services/public-hospitals-in-victoria" target="_blank">
                                        https://www.health.vic.gov.au/hospitals-and-health-services/public-hospitals-in-victoria
                                    </a>
                                </li>
                                <li>
                                    “Animal bites'', World Health Organization. Accessed Apr. 20, 2024. [Online]. Available: <br />
                                    <a href="https://www.who.int/news-room/fact-sheets/detail/animal-bites" target="_blank">
                                        https://www.who.int/news-room/fact-sheets/detail/animal-bites
                                    </a>
                                </li>
                            </ol>
                        </div>
                    </Col>
                </Row>

            </Container>
            {/* <BottomImg /> */}
        </>
    )
}
export default References;