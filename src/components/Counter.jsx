import { useState} from "react";
import './Counter.css'


const Counter = () => {

  const [counter, setCounter] = useState(0)


  const increment = () => {

   

    setCounter(counter + 1)
    
  }


  const decrement = () => {

    setCounter( counter - 1 )
    
  }


  return (

    <div className="container">

        <h1 className="counter"> { counter } </h1>



        <div className="buttons-container">
            <button onClick={increment} className="button button--increment"> + </button>
            <button onClick={decrement} className="button button--decrement"> - </button>
        </div>

      
    </div>
  )
}

export default Counter
