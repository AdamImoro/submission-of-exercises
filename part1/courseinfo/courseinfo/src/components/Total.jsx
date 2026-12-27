const Total = (props) =>{
    const parts = props.parts
    console.log(parts[0].exercises)

return(
    <div>
        <p>The total number of exercises is {parts[0].exercises + parts[1].exercises + 
        parts[2].exercises}</p>
    </div>
)
}


export default Total;