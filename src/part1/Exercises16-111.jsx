import { useState } from "react";

const Header = ({ text }) => <h1>{text}</h1>

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({ text, value }) => {
  return (
      <tr>
        <td>{text}</td>
        <td>{value}</td>
      </tr>
  )
} 

const Statistics = ({good, bad, neutral, all, average, positive}) => {
  if (all === 0) {
    return <p>No feedback given</p>
  }

  return (
    <table>
      <tbody>
        <StatisticLine text='good' value={good} />
        <StatisticLine text='neutral' value={neutral} />
        <StatisticLine text='bad' value={bad} />
        <StatisticLine text='all' value={all} />
        <StatisticLine text='average' value={average} />
        <StatisticLine text={'positive'} value={positive + '%'} />
      </tbody>
    </table>
  )
}

const UnicafeApp = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGood = () => {
    console.log('clicked good')
    setGood(prev => prev + 1)
  }

  const handleBad = () => {
    console.log('clicked bad')
    setBad(prev => prev + 1)
  }

  const handleNeutral = () => {
    console.log('clicked neutral')
    setNeutral(prev => prev + 1)
  }

  const total = good + neutral + bad
  const average = total === 0 ? 0 : (good - bad) / total
  const positive = total === 0 ? 0 : (good / total) * 100

  return (
    <>
      <Header text='give feedback' />
      <Button onClick={handleGood} text='good' />
      <Button onClick={handleNeutral} text='neutral' />
      <Button onClick={handleBad} text='bad' />
      <Header text='statistics' />
      <Statistics 
        good={good} 
        neutral={neutral} 
        bad={bad} 
        all={total} 
        average={average} 
        positive={positive}
      />
    </>
  )
}

export default UnicafeApp
