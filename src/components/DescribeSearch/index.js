import { Container, Col, Row } from "react-bootstrap";
import BottomImg from "../PublicPage/BottomImg";
import BackButton from '../PublicPage/BackButton.js';
import TopTextPop from './TopTextPop'
import FeaturesOption from './FeaturesOption'
import DescSearchResult from "./DescSearchResult/index.js";
import { useState, createContext, useEffect } from "react";
export const DescribeFeaturePageContext = createContext();
function DescribeSearch() {
    
    const [describeSearchData,setDescribeSearchData] = useState([]);
    return (
        <>
            <DescribeFeaturePageContext.Provider value={{ describeSearchData, setDescribeSearchData }}>
                <BackButton />
                <Container>
                    <Row>
                        <Col>
                            <TopTextPop />
                        </Col>
                    </Row>
                    <Row>
                        <FeaturesOption />
                    </Row>
                </Container>
                
                <DescSearchResult />
                {/* <BottomImg /> */}
            </DescribeFeaturePageContext.Provider>
        </>
    )
}
export default DescribeSearch;