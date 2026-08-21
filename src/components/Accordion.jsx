import { useState } from 'react'
import "./Accordion.css"

const Accordion = ({title, content}) => {

   const [isActive, setIsActive] = useState(false)

  return (
    <div>
      <section className="accordion-card">

        <div className="header" 
        onClick={() => setIsActive(!isActive)}>

            <div>{title}</div>

            <span className="icon"> 
                {isActive ? '-' : '+'}
            </span>

        </div>
        

        {isActive && (
                <p className="content">
                    {content}
                </p>
            )}


      </section>
    </div>
  )
}

export default Accordion
