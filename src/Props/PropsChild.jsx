import React from 'react'

function PropsChild(props) {
  return (
    <div>
        <hr />
        <h1>5.Props Children</h1>
      <h1>{props.game}</h1>
      <div>
        {props.children}
      </div>
    </div>
  )
}

export default PropsChild
