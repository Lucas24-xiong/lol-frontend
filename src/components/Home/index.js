import { Container, Row, Col,} from 'react-bootstrap';
import './index.css'
import SearchCard from './SearchCard';
import TopText from './TopText';
import HomeImgList from './HomeImgList';
import { Translator } from '@miracleufo/react-g-translator';

function Home() {
    return (
        <>
        <Translator from='en' to= 'ja'>
            <Container className='home_text'>
                <TopText></TopText>
                <HomeImgList />
                
                <Row className='justify-content-between'>
                    <Col >
                        <h2 id='home_subheader'>
                            Explore the Victorian fauna!
                        </h2>
                    </Col>
                </Row>

                <SearchCard />

                <Row>
                    <Col >
                        <div id='bottom_img'></div>
                    </Col>
                </Row>
            </Container>
            </Translator>
        </>
    )
}
export default Home;