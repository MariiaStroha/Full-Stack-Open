import { useState, useEffect } from 'react'

import dbservice from './axiosService'
import Person from './components/Person'
import Search from './components/Search'
import PersonForm from './components/PersonForm'
import Notification from './components/Notification'

const App = () => {

  const [people, setPeople] = useState([])

  const [newName, setNewName] = useState('')

  const[newNumber, setNewNumber] = useState('')

  const [message, setMessage] = useState(null)

  useEffect(() => {
    dbservice
      .getAll()
      .then(data => setPeople(data))
      .catch(e => alert(e))
  },[])

  const addPerson = (e) => {
    e.preventDefault()

    const exist = people.find(person => person.name === newName)

    if (!exist){
      const nameToAdd = {
        name: newName,
        number: newNumber,
      }
      dbservice.post(nameToAdd)
      .then(createdPerson => {
            setPeople(people.concat(createdPerson))
            setMessage(`Added ${nameToAdd.name}`)
            setTimeout(() => {
              setMessage(null)
            }, 3000)
    })
      .catch(e => console.log(e))
    }
    // if both name and number are identical to current newName and newNumber
    else if (exist.number === newNumber)
      alert(`${exist.name} already exists in the phonebook`)
    // Checks if the person name exists in db and then confirms if the user wants to change the number
    else if (window.confirm(`${newName} is already added to the phonebook. Replace the old number with a new one?`)){
      dbservice.patch(exist.id, newNumber).catch(e => console.log(e))
      setPeople(people.map(person => person.name === newName ? person = {...person, number: newNumber} : person))
    }

    setNewName('')
    setNewNumber('')
  }

  const handleDelete = (person) => {
    if (window.confirm(`Delete ${person.name}?`)){
      dbservice
        .deletePerson(person.id)
        .then(() => setPeople(people.filter(p => p.id !== person.id)))
        .catch(e => alert(e))
    }
  }

  return (
    <div>
      <h1>Phonebook</h1>
      <Notification message={message} />
      <Search people={people} />
      <h2>Add a Name</h2>
      <PersonForm 
        addPerson={addPerson} newName={newName} newNumber={newNumber} setNewName={setNewName} setNewNumber={setNewNumber}
      />
      <h2>Numbers</h2>
      <ul>
        {people.map(person => <Person key={person.id} person={person} onDelete={() => handleDelete(person)} />)}
      </ul>
    </div>
  )
}

export default App