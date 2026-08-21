import { useState } from "react";
import "./Testimonials.css"

const Testimonials = () => {
    
    const [currentIndex, setCurrentIndex] = useState(0)


    const testimonials = [

    {
      "id": 1,
      "name": "Sofia Martinez",
      "role": "Marketing Manager",
      "company": "Nova Digital",
      "image": "https://i.pravatar.cc/150?img=47",
      "rating": 5,
      "text": "Working with this team was an amazing experience. They understood our vision immediately and delivered a website that was both beautiful and easy to use."
    },
    {
      "id": 2,
      "name": "James Wilson",
      "role": "Startup Founder",
      "company": "Bright Labs",
      "image": "https://i.pravatar.cc/150?img=12",
      "rating": 5,
      "text": "The attention to detail was impressive. Communication was excellent throughout the project, and the final result exceeded our expectations."
    },
    {
      "id": 3,
      "name": "Emma Thompson",
      "role": "Product Designer",
      "company": "Vertex Studio",
      "image": "https://i.pravatar.cc/150?img=32",
      "rating": 4,
      "text": "A very professional experience from start to finish. The interface feels modern, intuitive, and perfectly aligned with our brand."
    },
    {
      "id": 4,
      "name": "Daniel Carter",
      "role": "CEO",
      "company": "Northstar Media",
      "image": "https://i.pravatar.cc/150?img=68",
      "rating": 5,
      "text": "They transformed our initial ideas into a polished digital experience. I would definitely recommend working with them."
    },
    {
      "id": 5,
      "name": "Olivia Anderson",
      "role": "Creative Director",
      "company": "Studio Eight",
      "image": "https://i.pravatar.cc/150?img=44",
      "rating": 5,
      "text": "Creative, responsive, and highly professional. The website looks fantastic and performs exactly the way we wanted."
    }
    ]

    const handlePrev = () => {
        setCurrentIndex((currentIndex + testimonials.length - 1 ) % testimonials.length)
    }

     const handleNext = () => {
        setCurrentIndex((currentIndex  + 1 ) % testimonials.length)
    }

  return (
    <div className="testimonials">

        <div className="testimonials-quote">
            {testimonials[currentIndex].text}
        </div>

        <div className="testimonials-author">
            {testimonials[currentIndex].name}
        </div>

        <div className="testimonials-nav">
            <button onClick={handlePrev}> prev </button>
            <button onClick={handleNext}> next </button>
        </div>
      
    </div>
  )
}

export default Testimonials
