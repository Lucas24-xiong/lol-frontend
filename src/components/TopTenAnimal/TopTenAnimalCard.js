import './index.css'
import { Card, Spinner } from 'react-bootstrap';
import { useState } from 'react';
function TopTenAnimalCardAnimalCard(props) {
    // const [cardFlip, setCardFlip] = useState(true)
    const { item } = props;

    return (
        <div className='top_ten_contniner' onTouchStart={(e)=>e.target.classList.toggle('hover')}>
                <Card className='top_ten_animal' >
                    <Card.Body className="front">
                        <img
                            src={item.url}
                            alt={item.common_name}
                        />
                        <h5>{item.common_name}</h5>
                    </Card.Body>
                    <Card.Body  className="back">
                        <div>
                            {item.description}
                        </div>
                        <h5>{item.common_name}</h5>
                    </Card.Body>
                    
                </Card>
        </div>
    )
}
export default TopTenAnimalCardAnimalCard;