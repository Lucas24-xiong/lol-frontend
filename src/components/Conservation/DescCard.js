import { Link } from "react-router-dom";
function DescCard() {
    return (
        <>
            <div className='desc_card'>
                <h5>
                Australian Wildlife Conservancy
                </h5>
                <p >
                    AWC's Strategy
                    Australian Wildlife Conservancy's story began on August 2, 1991 when Martin Copley purchased
                    Karakamia Wildlife Sanctuary in Western Australia. It has since grown to become the largest
                    private owner and manager of land for conservation in Australia, delivering and influencing
                    effective conservation across more than 12.9 million hectares across sanctuaries and partnership sites in iconic regions of Australia.
                </p>
                <Link to='/conservation_detail' style={{color:'#5468E7', textDecoration:'underline'}}>Learn more →</Link>
            </div>
        </>
    )
}
export default DescCard;