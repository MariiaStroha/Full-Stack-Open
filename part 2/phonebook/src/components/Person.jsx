const Person = ({ person, onDelete }) => <li>{person.name} {person.number} <button onClick={onDelete}>Delete</button> </li>

export default Person