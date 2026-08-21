import Accordion from "./components/Accordion";
import accordion from "./utils/content.js"



const App = () => {
  return (
    <div>

      {/* <Counter /> */}
      {/* <Todo/> */}
       {/* <Meals/> */}
       {/* <Calculator/> */}
       {/* <ToggleBackgroundColor/> */}
       {/* <HiddenSearchBar/> */}
       {/* <Testimonials/> */}
      <div className="accordion">
        {accordion.map(({id, title, content}) => (
          <Accordion
          key={id}
           title={title} 
           content={content}/>
        )
      )} 

  
      </div>

  </div>
  )
}

export default App
