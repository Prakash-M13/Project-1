import React from 'react'

function ConditionalRendering(props) {
  return (
    <div>
        <hr />
      <h1>7.Conditional Rendering</h1>
      <h1>Name:{props.Name}</h1>
      <h1>Age:{props.age}</h1>

      {props.age>=18?(
        <h1>You are Adult</h1>
      ):(
        <h1>Your are Minor</h1>
      )
      }
    </div>
  )
}

export default ConditionalRendering
