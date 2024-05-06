import './index.css'
import { Card, Spinner } from 'react-bootstrap';
import { useState } from 'react';
function TopTenAnimalCardAnimalCard(props) {
    const [cardFlip, setCardFlip] = useState(true)
    const { item } = props;
    // const [spinner_flag, setSpinnerFlag] = useState(true)

    const cardFlipHandler = (e) => {
        if (e.target.className === 'top_ten_contniner') {
            e.target.firstChild.style.transform = 'rotateY(180deg)'
            e.target.firstChild.style.transition = 'all 1s ease-out'
        }
        setTimeout(() => {
            setCardFlip(false)
        }, 500)


    }

    const cardRecoveryHandler = (e) => {
        if (e.target.className === 'top_ten_contniner') {
            console.log(e)
            e.target.firstChild.style.transform = 'rotateY(0deg)'
            e.target.firstChild.style.transition = 'all 1s ease-out'
        }
        setTimeout(() => {
            setCardFlip(true)
        }, 500)
    }
    return (
        <div className='top_ten_contniner' onMouseEnter={(e) => cardFlipHandler(e)} onMouseLeave={(e) => cardRecoveryHandler(e)}>
            {
                cardFlip ? <Card className='top_ten_animal' >
                    <Card.Body>
                        <img
                            src={item.url}
                            alt={item.common_name}
                        />
                        <h5>{item.common_name}</h5>
                    </Card.Body>
                </Card> :
                    <Card className='top_ten_animal' >
                        <Card.Body>
                            {item.description}
                        </Card.Body>
                    </Card>}
        </div>
    )
}
export default TopTenAnimalCardAnimalCard;