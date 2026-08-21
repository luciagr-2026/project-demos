import { useState } from "react"

import { FaSearch } from 'react-icons/fa'

import "./HiddenSearchBar.css"

const HiddenSearchBar = () => {

const [changeTheme, setChangeTheme] = useState(false)

const [showSearch, setShowSearch] = useState(false)

const backGroundColor = changeTheme ? 'black' : 'white'




const changeMode = () => {
    setShowSearch(true)
    setChangeTheme(true)
}

    return (
       
       

        <div className="container"

        style={{backgroundColor: backGroundColor}}
        >

            {showSearch ?  
            (
                <input type="text" placeholder="search..." />
            )

            :
            (

                < FaSearch onClick={changeMode} />
            )
}

        </div>


    )
}

export default HiddenSearchBar
