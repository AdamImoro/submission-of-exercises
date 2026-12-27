import StatisticsLine from "./StatisticsLine"

const Statistics = (props) =>{
    const {good, neutral, bad} = props
    const total = good + neutral + bad
    if (total == 0){
       return <p>No feedback</p>
    }
    return (
    <div>
    <StatisticsLine text="good" value={good} />
    <StatisticsLine text="neutral" value={neutral} />
    <StatisticsLine text="bad" value={bad} />
    <StatisticsLine text="All" value={total} />
      <p>Average {(good*1 + neutral*0 + bad*-1)/(total)}</p>
      <p>Positive feedback {good / (total)}</p>
    </div>
    )
}

export default Statistics;