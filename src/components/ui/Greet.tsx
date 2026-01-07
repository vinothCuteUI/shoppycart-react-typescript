import React from 'react'

const Greet = ({name}: {name?: string}) => {
    if(name) {
        return <h1>Hellow {name}</h1>
    }
  return <button>login</button>
}

export default Greet
