// TODO: Stopped at 1.10
import { useState } from 'react'

const Statistics = ({ total, good, bad, neutral }) => {
  return (
    <table>
      <tbody>
        <tr>
          <th>Good</th>
          <td>{good}</td>
        </tr>
        <tr>
          <th>Neutral</th>
          <td>{neutral}</td>
        </tr>
        <tr>
          <th>Bad</th>
          <td>{bad}</td>
        </tr>
        <tr>
          <th>Total</th>
          <td>{total}</td>
        </tr>
        <tr>
          <th>Average</th>
          <td>{((good * 1) + (bad * -1)) / total}</td>
        </tr>
        <tr>
          <th>Positive</th>
          <td>{(good / total) * 100} %</td>
        </tr>
      </tbody>
    </table>
  )
}

const StatisticsLine = ({ text, value }) => {
  <p>{text}: {value}</p>
}

const FeedbackButton = (props) => (<button onClick={props.onClick}>{props.feedback}</button>)

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  
  const total = good + bad + neutral

  const handleClick = (feedback) => {
    switch (feedback) {
      case "Good":
        setGood(good + 1)
        break;
      case "Neutral":
        setNeutral(neutral + 1)
        break;
      case "Bad":
        setBad(bad + 1)
        break;
    
      default:
        console.log("Invalid input")
        break;
    }
  }


  return (
    <div>
      <h1>Give Feedback</h1>
      <StatisticsLine text={"Good"} value={good} />
      <StatisticsLine text={"Neutral"} value={neutral} />
      <StatisticsLine text={"Bad"} value={bad} />
      <div>
        <FeedbackButton onClick={() => handleClick("Good")} feedback={"Good"} />
        <FeedbackButton onClick={() => handleClick("Neutral")} feedback={"Neutral"} />
        <FeedbackButton onClick={() => handleClick("Bad")} feedback={"Bad"} />
      </div>

      <div>
        <h4>Additional stats</h4>
        {total > 0 ? <Statistics total={total} good={good} neutral={neutral} bad={bad}/> : <p>No feedback given</p>}
      </div>
    </div>
  )
}

export default App