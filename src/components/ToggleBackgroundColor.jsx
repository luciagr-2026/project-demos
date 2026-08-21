import { useState } from "react";
import "./ToggleBackgroundColor.css"



const ToggleBackgroundColor = () => {

    const [darkMode, setDarKMode] = useState(false)


    const backgroundColor = darkMode ? '#1b1b1b' : 'yellow'
    const textColor = darkMode ? 'yellow' : 'black'

    const handleClick = () => {
        setDarKMode(!darkMode)
    }

    return (

        <div style={{ backgroundColor, color: textColor }}>

            <button onClick={handleClick}
                style={{

                    color: textColor,
                    border: `2px solid ${textColor}`
                }}>



                {darkMode ? (
                    <>

                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="yellow"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                            <path d="m6.34 17.66-1.41 1.41" />
                            <path d="m19.07 4.93-1.41 1.41" />
                        </svg>

                    </>

                ) : (
                    <>
                        <svg xmlns="http://www.w3.org/2000/svg"
                            width="16" height="16" fill="black"
                            class="bi bi-moon" viewBox="0 0 16 16">
                            <path d="M6 .278a.768.768 0 0 1 .08.858 7.208 
                        7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 
                        7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 
                        .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 
                        8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 
                        5.124.06A.752.752 0 0 1 6 
                        .278zM4.858 1.311A7.269 
                        7.269 0 0 0 1.025 7.71c0 4.02 
                        3.279 7.276 7.319 7.276a7.316 7.316 0 0 0 
                        5.205-2.162c-.337.042-.68.063-1.029.063-4.61 
                        0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286z" /> </svg>
                    </>
                )}

            </button>

            <section className="content">
                <h1> Welcome to my website </h1>
            </section>

        </div>
    )

}

export default ToggleBackgroundColor
