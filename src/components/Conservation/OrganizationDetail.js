import { Container, Row, Col, Button } from 'react-bootstrap';
import './index.css'
import AnimalLocationResult from '../MapSearch/AnimalLocationResult';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import BackButton from '../PublicPage/BackButton';
function OrganizationDetail() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [organizationDetailData, setOrganizationDetailData] = useState({})
    // navigate to comape page
    const compareHandler = () => {
        navigate('/compare_detail')
    }
    useEffect(() => {
        if (state.organizationName) {
            axios.get('https://x56k7jn0ad.execute-api.ap-southeast-2.amazonaws.com/default/getOrganisations', {
                params: {
                    name: state.organizationName
                }
            })
                .then(res => {
                    setOrganizationDetailData(res.data)
                })
                .catch(err => {
                    console.log(err)
                })
        }
        window.scrollTo(0, 0);
    }, [])
    return (
        <>
            <BackButton />
            <Container>
                <Row >
                    <Col>
                        <div className="conservation_top_text">
                            <img alt="" src="/asset/layout_img/compare.png" />
                            <div>
                                <span style={{ color: '#057157' }}>
                                    Animal Conservation Organisations
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row className='organization_detail'>
                    <h4>
                        {organizationDetailData.name}
                    </h4>
                    <div style={{ display: "flex" }}>
                        <span><img src={organizationDetailData.logo_url} /></span>
                        <span>
                            {
                                organizationDetailData.description && organizationDetailData.description.map((item, index) => {
                                    return <p key={index}>
                                        {item}
                                    </p>
                                })
                            }
                            <p>
                                Website: <a href={organizationDetailData.website_url} style={{ color: '#1AEDE0', textDecoration: 'underline' }}>{organizationDetailData.website_url}</a>
                            </p>
                            <p>
                                Donation: <a href={organizationDetailData.donation_url} style={{ color: '#1AEDE0', textDecoration: 'underline' }}>{organizationDetailData.donation_url}</a>
                            </p>
                            <p style={{ display: organizationDetailData.volunteer_url === "nan" ? "none" : "black" }}>
                                Volunteer: <a href={organizationDetailData.volunteer_url} style={{ color: '#1AEDE0', textDecoration: 'underline' }}>{organizationDetailData.volunteer_url}</a>
                            </p>
                        </span>
                    </div>


                </Row>

                <Row>
                    <Col className='text-center'>
                        <div >
                            <Button className='home_learn_btn' variant="success" onClick={compareHandler} >
                                Compare the Organisations!
                            </Button>
                        </div>
                    </Col>
                    <h3 style={{ color: 'white', marginBottom: '20px' }}>
                        Visit us:
                    </h3>
                    <div className='organization-map'>
                        {
                            organizationDetailData.lat && <AnimalLocationResult mark_locations={[{
                                "lat": +organizationDetailData.lat,
                                "lon": +organizationDetailData.lon
                            }]} address = {organizationDetailData.address} />
                        }
                    </div>
                </Row>
            </Container>
        </>
    )
}
export default OrganizationDetail;