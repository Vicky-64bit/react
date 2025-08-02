import { useState } from "react"

export default function CommnetsForm() {
    let [formData, setFormData] = useState({
        username: "",
        remarks: "",
        rating: 5
    });

    let handleInputChange = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value };
        });
    }

    let handleSubmit = (event) => {
        console.log(formData);
        event.preventDefault();
        setFormData({
        username: "",
        remarks: "",
        rating: 1
    });
    }


    return (
        <div>
            <h4>Give a commnet</h4>
            <form action="" onSubmit={handleSubmit} >

                <label htmlFor="username">Username: </label>
                <input type="text" name="username" id="username" placeholder="username" value={formData.username} onChange={handleInputChange} />
                <br /><br /><br />

                <label htmlFor="remarks">Remarks: </label>
                <textarea name="remarks" id="remarks" value={formData.remarks} placeholder="add few remarks" onChange={handleInputChange}>Remarks</textarea>
                <br /><br /><br />

                <label htmlFor="rating">Rating: </label>
                <input type="number" id="rating" name="rating" placeholder="rating" min={1} max={5} value={formData.rating} onChange={handleInputChange} />
                <br /><br /><br />

                <button>Add Commnet</button>

            </form>
        </div>
    )
    // id and htmlFor of input and label should be same
    // name and the key of state object should be same
}