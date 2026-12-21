import axios from 'axios'

const url = 'http://localhost:3001/people'

const getAll = () => axios.get(url).then(response => response.data)

const post = person => axios.post(url, person).then(response => response.data)

const patch = (id, number) => axios.patch(`${url}/${id}`, {number: number})

const deletePerson = id => axios.delete(`${url}/${id}`)

export default { getAll, post, patch, deletePerson}
