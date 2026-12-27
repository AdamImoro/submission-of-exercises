import Part from './Part.jsx'


const Content = (props) =>{

    return(
        <>
        <Part exercise={props.exercises1} part={props.part1} />
        <Part exercise={props.exercises2} part={props.part2} />
        <Part exercise={props.exercises3} part={props.part3} />
        </>
    )
}

export default Content;