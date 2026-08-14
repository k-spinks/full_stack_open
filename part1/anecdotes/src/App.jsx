import { useState } from 'react'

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
   
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState({ 0: 1, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 })

    const handleClick = () => {
    const random = Math.floor(Math.random() * anecdotes.length);
    setSelected(random)
  }

  const handleUpVote = () => {
  setVotes({
      ...votes,
      [selected]: votes[selected] + 1
    })
  }

  let highestKey = null;
  let highestValue = -Infinity;

  for (const key in votes) {
    if (votes[key] > highestValue) {
      highestValue = votes[key];
      highestKey = key;
    }
  }

  return (
    <div>
      <h3>Anecdote of the day</h3>
      {anecdotes[selected]} {" "}
      {`has ${votes[selected]} likes`}
      <button onClick={handleClick}>Next Anecdotes</button>
      <button onClick={handleUpVote}>Like</button>

      <h3>Most popular anecdote</h3>
      {`${anecdotes[highestKey]} with ${votes[highestKey]} votes`}
    </div>
  )
}

export default App