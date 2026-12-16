const Part = ({part}) => {
  return(
    <p>{part.name}: {part.exercises} exercises</p>
  )
}

const Content = ({parts}) => {
  const toRender = parts.map(part => <Part key='part.id' part={part} />)
  return toRender
}

export default Content