import { useState, useRef } from 'react'

const Button = ({text, onClick}) => <button onClick={onClick}> {text} </button>

const MostVoted = ({anecdote, votes}) => {
  if(votes === 0)
    return(<p>No votes were cast yet. Be the first to vote!</p>)
  return(<p>{anecdote} - has {votes} votes</p>)
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  // Get the length of the array
  const length = anecdotes.length

  // Create an array for votes
  let votesArray = []
  for (let i = 0; i < length; i++){
    votesArray.push(0)
  }

  const [selected, setSelected] = useState(0)

  const [votes, setVotes] = useState(votesArray)

  // Stores the index of the most voted anecdote in useRef(to escape unnecesary rerenders)
  const mostVoted = useRef(0)

  const handleClick = () => {
    // Next anecdote(generates a random number)
    const next = Math.floor(Math.random() * length)
    setSelected(next)
  }

  const handleVote = () => {
    const copy = [...votes]
    copy[selected] += 1
    setVotes(copy)

    const found = copy.findIndex((element) => element > copy[selected])
    if(found !== -1)
      mostVoted.current = found
    else
      mostVoted.current = copy.indexOf(copy[selected])
  }


  return (
    <div>
      <h1>Anecdote of the day</h1>
      <p>{anecdotes[selected]}</p>
      <Button text='Vote' onClick={handleVote} />
      <Button text='Next anecdote' onClick={handleClick} />
      <h1>Anecdote with most votes</h1>
      <MostVoted anecdote={anecdotes[mostVoted.current]} votes={votes[mostVoted.current]} />
    </div>
  )
}

export default App