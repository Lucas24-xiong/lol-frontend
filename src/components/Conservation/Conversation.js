import { Container, Row, Col } from 'react-bootstrap';
import './index.css'
import ImgCard from './ImgCard';
import DescCard from './DescCard';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from "uuid";
import axios from 'axios';
import BackButton from "../PublicPage/BackButton.js"
function Conversation() {

    // store organization data
    const [organizatin_data, setOrganizationData] = useState([])

    //get organization data by axios get
    useEffect(() => {
        axios.get('https://x56k7jn0ad.execute-api.ap-southeast-2.amazonaws.com/default/getOrganisations')
            .then(res => {
                setOrganizationData(res.data)
            })
            .catch(err => {
                console.log(err)
            });
    }, [])
    return (
        <>
            <BackButton />
            <Container style={{backgroundColor:"white", color:"#385C42"}}>
                <Row >
                    <Col>
                        <div className="conservation_top_text">
                            <img alt="" src="/asset/layout_img/conservation_top.png" />
                            <div>
                                <span style={{ color: "#C8C0B7" }}>
                                    Animal Conservation Organisations
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row>
                    {
                        organizatin_data.map((item, index) => {
                            return (
                                index % 2 == 0 ? 
                                <div className='conservation_card' key={index}>
                                    <ImgCard item = {item} />
                                    <DescCard item = {item}/>
                                </div> : <div className='conservation_card' key={index}>
                                    <DescCard item = {item}/>
                                    <ImgCard item = {item}/>
                                </div>
                            )
                        })
                    }
                </Row>
            </Container>

        </>
    )
}
export default Conversation;