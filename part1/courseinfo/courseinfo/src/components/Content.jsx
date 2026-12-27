import Part from './Part.jsx'


const Content = (props) =>{
 console.log(props)
 const parts = props.parts
  console.log(parts[0].exercises)
    return(
        <>
        {}
        <Part exercise={parts[0].exercises} part={parts[0].name} />
        <Part exercise={parts[1].exercises} part={parts[1].name} />
        <Part exercise={parts[2].exercises} part={parts[2].name} />
        </>
    )
}

export default Content;