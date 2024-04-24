import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import animalNameData from '../../assets/data/animal_names.json'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './index.css'

function NameSearchAnimal() {
    const navigate = useNavigate();
    // search by name function when select recommendation name
    const handleOnSelect = (item) => {
        axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName', {
            params: {
                name: item.name || item
            }
        })
            .then(response => {
                if(response.data.message) throw response
                navigate('/name-search-result', {state:{animals_result:response.data}})
            })
            .catch(err => {
                if(err.status === 200){
                    alert(err.data.message)
                }else{
                    alert(err.response.data.message)
                }
            })
    }
    // handle enter event
    const handleOnEnter = (e) => {
        if(e.code === "Enter"){
        let animal_name = document.querySelector('.search_name input').value.trim()
            handleOnSelect(animal_name)  // transmit item
        }
    }

    return (
        <div onKeyUp={(e) => handleOnEnter(e)}>
            {/* reference from react-search-autocomplete */}
            <ReactSearchAutocomplete
                items={animalNameData}
                onSelect={handleOnSelect}
                placeholder="Search Animal"
                className='search_name'
            />
        </div>
    )
}
export default NameSearchAnimal;