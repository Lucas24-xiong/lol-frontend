import { ReactSearchAutocomplete } from 'react-search-autocomplete'
import animalNameData from '../../assets/data/animal_names.json'
import axios from 'axios'
import './index.css'

function NameSearchAnimal() {
    // search by name function
    const handleOnSelect = (item) => {
        axios.get('https://gxj62du55h.execute-api.ap-southeast-2.amazonaws.com/default/searchByName', {
            params: {
                name: item.name
            }
        })
            .then(response => {
                if(response.data.message) throw response.data.message
                console.log(response)
            })
            .catch(err => {
                alert(err)
            })
    }

    const handleOnEnter = (e) => {
        if(e.code === "Enter"){
            // console.log("hhh")
            //  handleOnSelect("asdasd")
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