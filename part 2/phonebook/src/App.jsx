import { useState } from 'react'

import Person from './components/Person'

const App = () => {
  const [people, setPeople] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1  }
  ]) 
  const [newName, setNewName] = useState('')

  const[newNumber, setNewNumber] = useState('')

  const addPerson = (e) => {
    e.preventDefault()
    if(people.find(person => person.name === newName)){
      alert(`${newName} already exists in the phonebook`)
    }
    else{
      const nameToAdd = {
        name: newName,
        number: newNumber,
        id: people.length + 1
      }
      setPeople(people.concat(nameToAdd))
    }
      setNewName('')
      setNewNumber('')
  }

  return (
    <div>
      <h1>Phonebook</h1>
      <form onSubmit={addPerson}>
        <div>
          Name: <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                 />
        </div>
        <div>
          Number: <input
                    value={newNumber}
                    onChange={(e) => setNewNumber(e.target.value)}
                   />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <ul>
        {people.map(person => <Person key={person.id} info={person} />)}
      </ul>
    </div>
  )
}

export default App