import { useState } from "react";

const Header = ({ text }) => <h1>{text}</h1>

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const Votes = ({ value }) => <p>has {value} votes</p>

const AnecdotesApp = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percecnt of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the rood of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as clearly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.',
    'The best way to get a project done faster is to start sooner.'
  ]

  const [selected0, setSelected0] = useState(0)
  const [selected, setSelected] = useState(
    () => Math.floor(Math.random() * anecdotes.length)
  )

  const [votes, setVotes] = useState({ 
    0: 1, 
    1: 3, 
    2: 4, 
    3: 2 
  })

  // // each has 0 vote
  // const [votesss, setVotesss] = useState(
  //   Array(anecdotes.length).fill(0)
  // )
  // const getVotesss = () => {
  //   setVotesss(prev => 
  //     prev.map((vote, index) =>
  //       index === selected ? vote + 1 : vote)
  //   )
  // }
  // const mostVotesss = Math.max(...votesss)
  // const mostVotedIndex = votesss.indexOf(mostVotesss)

  const getRandomly = () => {
    const randomIndex = Math.floor(Math.random() * anecdotes.length)
    setSelected(randomIndex)
    console.log(randomIndex)
  }

  const getRandomNumber = () => {
    let randomNumber
    do {
      randomNumber = Math.floor(Math.random() * anecdotes.length)
    } while (randomNumber === selected)
      setSelected(randomNumber)
      console.log(selected, randomNumber)
  }

  const getVote = () => {
    setVotes(prev => ({
      ...prev,
      [selected]: (prev[selected] || 0) + 1
    }))
    console.log(votes)
  }

  const mostVoted = Object.entries(votes).reduce((max, current) => {
    return current[1] > max[1] ? current : max
  })

  return (
    <>
      <Header text='Anecdote of the day' />
      {anecdotes[selected]}
      <Votes value={votes[selected] || 0} />
      <Button onClick={getVote} text='vote' />
      <Button onClick={getRandomNumber} text='next anecdote' />
      <Header text='Anecdote with most votes' />
      {anecdotes[Number(mostVoted[0])]}
      <Votes value={mostVoted[1]} />

      {/* <Header text='The most voted ancedote' />
      {votesss.some(vote => vote > 0) ? (
        <>
          {anecdotes[mostVotedIndex]}
          <Votes value={mostVotesss} />
        </>
      ) : (
        <p>No votes yet!</p>
      )} */}
    </>
  )
}

export default AnecdotesApp
