import { Container, Row, Col, Button } from 'react-bootstrap';
import './index.css'
import axios from 'axios'
import { useEffect, useState } from 'react';
import organization_bar from '../../utils/instance_bar.js'
import draw_line from '../../utils/instance_line.js'
import BackButton from "../PublicPage/BackButton.js"
import { Link } from 'react-router-dom';
function CompareOrganization() {
    const [organisationData, setOrganisationData] = useState([]);
    useEffect(() => {
        axios.get("https://x56k7jn0ad.execute-api.ap-southeast-2.amazonaws.com/default/getOrganisations?stats")
            .then(res => {
                const avtivities_data = res.data[2].num_activities_all.slice(0, 5).map((item) => ({
                    "organization": item.acronym ? item.acronym : item.name,
                    "count": item.num_activities
                }));

                const donation_data = res.data[3].donations_all.map(item => {
                    return {
                        "organization": item.acronym ? item.acronym : item.name,
                        "count": item.donations
                    }
                })

                const grants_data = res.data[4].govt_grants_all.map(item => {
                    return {
                        "organization": item.acronym ? item.acronym : item.name,
                        "count": item.govt_grants
                    }
                })
                setOrganisationData(res.data)
                // organization_bar(organization_bar_data)
                return { avtivities_data, donation_data, grants_data }
            })
            .then((res) => {
                const { avtivities_data, donation_data, grants_data } = res;
                let donation_node = document.getElementById("donation_line");
                let grants_node = document.getElementById("grants_line");
                // drwa bar cart
                organization_bar(avtivities_data)
                // draw line chart
                draw_line(donation_data.slice(0, 5), donation_node, "donation");
                draw_line(grants_data.slice(0, 5), grants_node, "grants");
            })
            .catch(err => {
                console.log(err)
            })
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
                <Row>
                    <Col>
                        <div className='organization_card' style={{ backgroundColor: " #406B61" }}>
                            <h4 style={{ color: "white" }}>
                                Number of Volunteers in each organisation
                            </h4>
                            <div className='organization_volunteer'>
                                {
                                    organisationData[0] && organisationData[0].num_volunteers_all.map((item, index) => {
                                        return (<span key={index}>
                                            <img src={`/asset/organization/volunteers/volunteer${index}.png`} />
                                            <div style={{ fontWeight: "600" }}>{item.num_volunteers}</div>
                                            <Link to='/conservation_detail' state={{ organizationName: item.name }} style={{ textAlign: 'center', fontWeight: "600", textDecoration: "none", color: "white" }}>
                                                <div >{item.name}</div>
                                            </Link>
                                        </span>)
                                    })
                                }
                            </div>
                        </div>

                        <div className='organization_card' style={{ backgroundColor: " #C0BAAF" }}>
                            <h4 style={{ color: "#067633" }}>
                                Number of Saved species by each organisation(2020-2024)
                            </h4>
                            <div className='organization_volunteer' style={{ color: "#067633" }}>
                                {
                                    organisationData[1] && organisationData[1].num_saved_animals_all.map((item, index) => {
                                        return (<span>
                                            <img src={`/asset/organization/savedAnimals/save${index}.png`} />
                                            <div style={{ fontWeight: "600" }}>{item.num_saved_animals}</div>
                                            <Link to='/conservation_detail' state={{ organizationName: item.name }} style={{ textAlign: 'center', fontWeight: "600",textDecoration: "none",  color: "#067633" }}>
                                                <div >{item.name}</div>
                                            </Link>
                                        </span>)
                                    })
                                }
                            </div>
                        </div>

                        <div className='organization_card' style={{ backgroundColor: " #406B61" }}>
                            <h4 style={{ color: "white" }}>
                                Number of Successful projects by each organisation(2020-2024)
                            </h4>
                            {/* <div style={{width:"60%", margin:"0, auto", backgroundColor:"white"}}> */}
                            <div className='chart_container' id='right_side_container' >
                            </div>
                            {/* </div> */}
                        </div>

                        <div className='organization_card' style={{ backgroundColor: " #C0BAAF" }}>
                            <h4 style={{ color: "#067633" }}>
                                Donations and Grants by each organisation(2020-2024)
                            </h4>
                            <span style={{ display: "inline-block", width: "48%" }}>
                                <h5 style={{ color: "#067633" }}>Donation</h5>
                                <div className='chart_container' id='donation_line'>
                                </div>

                            </span>
                            <span style={{ display: "inline-block", width: "48%", marginLeft: "4%" }} >
                                <h5 style={{ color: "#067633" }}>Grants</h5>
                                <div className='chart_container' id='grants_line'>
                                </div>
                            </span>
                        </div>

                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default CompareOrganization;