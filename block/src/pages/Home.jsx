import React from 'react'
import Button from '../component/Button'

const Home = () => {
  return (
    <div>
    <Button name="Click Me" colour="red" onClick={() => alert('Button Clicked!')} />
    <Button name="Submit" colour="green" onClick={() => alert('Submitted!')} />
    </div>
  )
}

export default Home