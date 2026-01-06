import React from 'react'

function Hashirama(props) {
    return (
        <div>
            <h2>Props</h2>
            <div>{/*Simple props*/}
                <h1>1.Simple Props</h1>
                <h1>Name:{props.name}</h1>
            </div>
<hr />

            <div className="box">
                <h1>2.Multiple Props</h1>
                <h1>Name:{props.name}</h1>
                <h1>Age:{props.age}</h1>
                <h1>City:{props.city}</h1>
            </div>
<hr />

            <div className="box">
                <h1>3.Passing Objects in props</h1>
                <h1>Name:{props.detail.peyar}</h1>
                <h1>Id:{props.detail.id}</h1>
                <h1>City:{props.detail.fav}</h1>
            </div>
        </div>
    )
}

export default Hashirama
