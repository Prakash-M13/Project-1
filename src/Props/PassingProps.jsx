import React from 'react'

function PassingProps(props) {
  return (
    <div>
        <hr />
        <h1>6.Passing props as function</h1>
      <button onClick={props.onPress}>Show Alert</button>
    </div>
  )
}

export default PassingProps
