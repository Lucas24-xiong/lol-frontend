import './index.css'
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useContext, useState } from "react";
import { DescribeFeaturePageContext } from '../index'
import AnimalCard from '../../PublicPage/AnimalCard';
function DescSearchResult() {
    const { describeSearchData } = useContext(DescribeFeaturePageContext);
    const animal_list = describeSearchData;
    return (
        <>
            <Container>
                <Row className='result_ani_img' xl={4}  lg={4} md={4} xs={2} >
                    {
                        animal_list.map((item, index) => {
                            return <AnimalCard item = {item} key={index} />
                        })
                    }
                </Row>
            </Container>
        </>
    )
}
export default DescSearchResult;