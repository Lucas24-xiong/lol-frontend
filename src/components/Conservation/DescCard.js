import { Link } from "react-router-dom";
function DescCard(props) {
    const { item } = props
    return (
        <>
            <div className='desc_card'>
                <h5>
                    {item.name}
                </h5>
                {
                    item.description.map((desc_paragraph,index)=>{
                        return <p key={index}>
                            {desc_paragraph}
                        </p>
                    })
                }
                <Link to='/conservation_detail' state={{organizationName:item.name}} style={{ color: '#5468E7', textDecoration: 'underline' }}>Learn more →</Link>
            </div>
        </>
    )
}
export default DescCard;