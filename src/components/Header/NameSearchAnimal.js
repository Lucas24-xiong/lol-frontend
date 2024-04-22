import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import animalNameData from '../../assets/data/animal_names.json'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './index.css'

function NameSearchAnimal() {
    const navigate = useNavigate();
    // search by name function
    const handleOnSelect = (item) => {
        axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName', {
            params: {
                name: item||item.name
            }
        })
            .then(response => {
                if(response.data.message) throw response.data.message
                navigate('/name-search-result', {state:{animals_result:response.data}})
            })
            .catch(err => {
                alert(err)
            })
    }

    const handleOnEnter = (e) => {
        if(e.code === "Enter"){
        let animal_name = document.querySelector('.search_name input').value
            handleOnSelect(animal_name)
        }
    }


    const formatResult = (item) => {
        return (
            <>
                <span style={{ display: 'block', textAlign: 'left' }}>{item.name}</span>
            </>
        )
    }

    return (
        <div onKeyUp={(e) => handleOnEnter(e)}>
            <ReactSearchAutocomplete
                items={animalNameData}
                onSelect={handleOnSelect}
                formatResult={formatResult}
                placeholder="Search Animal"
                className='search_name'
            />
        </div>
    )
}
export default NameSearchAnimal;