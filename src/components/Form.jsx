import { useState } from "react";
import cardImg from "../assets/card-img.jpg";
import "./Form.css"

const Form = () => {

const [username, setUsername] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [confirmPassword, setCofirmPassword] = ('')

const [errorUserName, setErrorUserName] = useState('')
const [errorEmail, setErrorEmail] = useState('')
const [errorPassword, setErrorPassword] = useState('')
const [errorConfirmPassword, setErrorConfirmPassword] = useState('')

const [userColor, setUserColor] = useState('')
const [emailColor, setEmailColor] = useState('')
const [passwordColor, setPasswordColor] = useState('')
const [confirmPasswordColor, setConfirmPasswordColor] = useState('')


  function validate(e) {
    e.preventDefault();

    if (username.length > 8) {
      setErrorUserName("");
      setUserColor("green");
    } else {
      setErrorUserName("Username must be 8 letters long.");
      setUserColor("red");
    }

    if (email.includes("@gmail")) {
      setErrorEmail("");
      setEmailColor("green");
    } else {
      setEmailColor("red");
      setErrorEmail("Email should have @gmail");
    }

    if (password.length > 8) {
      setErrorPassword("");
      setPasswordColor("green");
    } else {
      setErrorPassword("Password should be 8 letters long ");
      setPasswordColor("red");
    }

    if (password != "" && password == confirmPassword) {
      setErrorConfirmPassword("");
      setConfirmPasswordColor("green");
    } else {
      setErrorConfirmPassword("Passwords didn't matched.");
      setConfirmPasswordColor("red");
    }
  }

  return (
    <>
    <div className="card">

      <img src={cardImg} alt="img" className="card-img" />

    <form>
      <input 
      type="text" 
      placeholder="name"
      style={{borderColor: userColor}}
      value={username}
      onChange={(e) => setUsername(e.target.value)}
        />

    <p className="error"> {errorUserName} </p>

    <input 
    type="email" 
    placeholder="email" 
    style={{borderColor: emailColor}}
    value={email}
    onChange={(e) => setEmail(e.target.value)}
     />

  <p className="error"> {errorEmail} </p>


<input 
    type="password" 
    placeholder="password" 
    style={{borderColor: passwordColor}}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
     />

  <p className="error"> {errorPassword} </p>

  <input 
    type="password" 
    placeholder="confirm password" 
    style={{borderColor: confirmPasswordColor}}
    value={confirmPassword}
    onChange={(e) => setCofirmPassword(e.target.value)}
     />

  <p className="error"> {errorConfirmPassword} </p>

  <button className="submit-btn" onClick={validate}> send </button>

 </form>

</div>
</>
  )
}

export default Form
