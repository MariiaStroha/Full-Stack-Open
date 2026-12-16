const Total = ({exercises}) => {
    
  const length = exercises.length

  const calculateSum = (length, array) => {
    let sum = 0
    for (let i = 0; i < length; i++) {
      if (i === 0){
        sum = array[0]
        console.log(sum)
      }
      else{
        sum = sum + array[i]
        console.log(sum)
      }
    }
    return sum
  }
  return(
    <p>Total number of exercises: {calculateSum(length, exercises)} </p>
  )
}

export default Total