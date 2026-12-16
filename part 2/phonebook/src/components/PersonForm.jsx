const PersonForm = ({addPerson, newName, newNumber, setNewName, setNewNumber}) => (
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
) 

export default PersonForm