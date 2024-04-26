import { Container, Row, Col, Alert } from "react-bootstrap";
import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import animalNameData from '../../assets/data/animal_names.json'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import './index.css'

function NameSearchAnimal() {
    const [alertMessage, setAlertMessage] = useState("")
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    // search by name function when select recommendation name
    const handleOnSelect = (item) => {
        axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName', {
            params: {
                name: item.name || item
            }
        })
            .then(response => {
                if (response.data.message) throw response.data.message
                navigate('/name-search-result', { state: { animals_result: response.data } })
            })
            .catch(err => {
                console.log(err);
                if (err == 'No matches found') {
                    setAlertMessage(err)
                } else {
                    // setAlertMessage(err.response.data.message)
                    setAlertMessage("At least 3 characters")
                }
            })
    }
    // handle enter event
    const handleOnEnter = (e) => {
        if (e.code === "Enter") {
            let animal_name = document.querySelector('.search_name input').value.trim();
            handleOnSelect(animal_name)  // transmit item            
        }
    }

    // Handle alert dismissal
    const handleAlertDismiss = () => {
        setAlertMessage(""); // Clear the alert message when dismissed
    };

    const handleOnSearch = (input) => {
        setSearchTerm(input);
        if (input === '') {
            setAlertMessage(''); // Clear the error when the input is empty
        }
    };

    return (
        <>
            <Container>
                <Row>
                    <div onKeyUp={(e) => handleOnEnter(e)}  >
                        {/* reference from react-search-autocomplete */}
                        <ReactSearchAutocomplete
                            items={animalNameData}
                            onSelect={handleOnSelect}
                            onSearch={handleOnSearch}
                            placeholder="Search Animal"
                            className='search_name'
                        />
                        <div style={{position:'relative'}}>
                        {alertMessage && ( // Ensure the alert is displayed when alertMessage has content
                            <Alert
                                id="search_name_alter"
                                dismissible
                                variant="danger"
                                onClose={handleAlertDismiss} // Dismiss the alert on user action
                                // style={{ marginTop: '10px' }} // Optional styling for better visibility
                            >
                                {alertMessage}
                            </Alert>
                        )}
                        </div>
                    </div>

                </Row>
            </Container>
        </>
    )
}
export default NameSearchAnimal;