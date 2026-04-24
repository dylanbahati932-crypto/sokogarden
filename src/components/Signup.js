import "bootstrap/dist/css/bootstrap.css";// styling the UI
import { Link } from "react-router-dom"; //used for routing 
import axios from "axios"; //used for API access
import { useState } from "react"; //used for state management

const Signup = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    //hooks help to indicate state of sign up process
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");


    //function to submit the form
    const submit = async (e) => {
        e.preventDefault() //prevents the default Js actions

        setLoading("Please wait as we try to upload data...")

        try {
            // add the data in the hooks
            const data = new FormData()
            data.append("username", username);
            data.append("email", email);
            data.append("password", password);
            data.append("phone", phone);

            //post the data to the API
            const response = await axios.post("https://bahati.alwaysdata.net/api/signup", data)

            // update the state to loading
            setLoading("");
            

            //set the success hook to show message
            //setSuccess("Data ");
            setSuccess(response.data.message);

            //clear the form  input fields after data submissions
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");

        } catch (error) {
            setLoading("");
            setError(error.message);
        }

    };

    //Initialize the hooks

    return(
        <div className="row justify-content-center mt-2">
            <div className="col-md-6 card shadow p-4 text-white bg-dark">
                <h2 className="display-3 text-warning">Sign Up</h2>

                {/* form */}
                <form onSubmit={submit}>
                    {loading}
                    {success}
                    {error}


                    <input 
                    type="text"
                    className="form-control" 
                    placeholder="Enter username" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required />

                    <br />
                    <input 
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />

                    <br />
                    <input 
                    type="password"
                    className="form-control"
                    placeholder="Enter password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required />

                    <br />
                    <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required />

                    <br />

                    <button type="submit" className="btn btn-primary">Create Acoount</button>
                </form>

                 Already have an account? <Link to= "/signin">Sign in</Link> 
            </div>
        </div>
    );
};
export default Signup;