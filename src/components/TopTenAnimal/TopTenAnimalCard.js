import './index.css'
import { Card, Spinner } from 'react-bootstrap';
import { useState } from 'react';
function TopTenAnimalCardAnimalCard(props) {
    // const [cardFlip, setCardFlip] = useState(true)
    const { item } = props;

    return (
        <div className='top_ten_contniner' ontouchstart="this.classList.toggle('hover');">
                <Card className='top_ten_animal' >
                    <Card.Body class="front">
                        <img
                            src={item.url}
                            alt={item.common_name}
                        />
                        <h5>{item.common_name}</h5>
                    </Card.Body>
                    <Card.Body  class="back">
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