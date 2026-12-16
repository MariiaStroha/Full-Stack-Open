import { useState } from 'react'

import Person from './components/Person'
import Search from './components/Search'
import PersonForm from './components/PersonForm'

const App = () => {
  const [people, setPeople] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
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
      <Search people={people} />
      <h2>Add a Name</h2>
      <PersonForm 
        addPerson={addPerson} newName={newName} newNumber={newNumber} setNewName={setNewName} setNewNumber={setNewNumber}
      />
      <h2>Numbers</h2>
      <ul>
        {people.map(person => <Person key={person.id} info={person} />)}
      </ul>
    </div>
  )
}

export default App