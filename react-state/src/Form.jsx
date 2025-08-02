import { useState } from "react"

export default function Form(){
    let [formData, setFormData] = useState({
        fullName: "",
        username: "", 
        password: "",
    })

    // let handleNameChange = (event) =>{
    //     // console.log(event.target.value);
    //     setFullName(event.target.value);
    // }
    // let handleUsername = (event) =>{
    //     // console.log(event.target.value);
    //     setUserName(event.target.value);
    // }

    let handleInputChange = (event) => {
        setFormData( (currData)=>{
            return {...currData, [event.target.name]:  event.target.value};
        });
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData)
        setFormData({
            fullName: "",
            username: "",
            password: "",
        }); 
    } 

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Name: </label>
            <input type="text" name="fullName" id="fullName" placeholder="Enter your Full name" value={formData.fullName} onChange={handleInputChange} />

            <br /><br />

            <label htmlFor="username">Username: </label>
            <input type="text" name="username" id="username" placeholder="Enter Username" value={formData.username} onChange={handleInputChange} />

            <br /><br />

            <label htmlFor="password">Password: </label>
            <input type="password" name="password" id="password" placeholder="Enter Username" value={formData.password} onChange={handleInputChange} />
            
            

            <button>Submit</button>
        </form>
    )
}