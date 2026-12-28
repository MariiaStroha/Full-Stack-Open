import { useState } from 'react'

import Person from './Person'

const Search = ({ people }) => {
    const [value, setValue] = useState('')
    const[filteredPeople, setFilteredPeople] = useState('')

    const onChange = (e) => {
        const search = e.target.value
        setValue(search)

        if(search === ''){
            setFilteredPeople('')
            return
        }

        const filtered = people.filter(person => person.name.toLowerCase().includes(search.toLowerCase()))

        if(filtered.length !== 0)
            setFilteredPeople(filtered.map(person =><li key={person.id}> {person.name} {person.number} </li>))
        else
            setFilteredPeople(<p>No match</p>)
    }

    return(
        <>
            <h2>Search for name</h2>
            <input value={value}
                    onChange={onChange}
            />
            {filteredPeople}
        </>
    )
}

export default Search