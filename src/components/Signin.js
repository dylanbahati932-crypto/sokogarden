import "bootstrap/dist/css/bootstrap.css"; //styling UI
import { data, Link, useNavigate } from "react-router-dom"; //used for routing or navigation
import axios from "axios"; // used for accesin the API
import { useState } from "react";  // used to manage state




const Signin = () => {
    //define the hooks
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState("");
    const [error, setError] = useState("");
    

    // hook for navigation
    const navigate = useNavigate()

    //function to help submit the data
    const submit = async (e) => {
        e.preventDefault() // prevents default form submission

        setLoading("Please wait as we log you in");

        try {

            const data = new FormData();
            data.append("email", email);
            data.append("password", password);

            //post the data to API
            const response = await axios.post("https://bahati.alwaysdata.net/api/signin", data);

            setLoading("");
            
            //check if the response has the user
            if(response.data.user) {
                //take us to the home page
                navigate("/")
            }else {
                    //user not found
                    setError("Login Failed")
            }
            }
            catch (error) {
            setLoading("");
            setError("There was a server error")

        }
    };


    return (
        <div className="row justify-content-center mt-5">
            <div className="col-md-6 card shadow p-4 bg-dark text-success">

                <h2 className="text-white">Sign In</h2>


                {/* form */}
                <form onSubmit={submit}>
                    {/* bind */}
                    <h4 className="text-danger bg-dark"></h4>{loading}
                    {error}
                    


                    <input 
                    type="email"
                    placeholder="Enter email..."
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />

                    <br />
                    <input
                    type="password"
                    placeholder="Enter password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required />

                    <br />

                    <button type="submit" className="btn btn-dark text-white w-100 bg-success">Log In</button>

                </form>
               <p className="text-warning"> Don't have an account?</p> <Link to={"/signup"}>Sign Up</Link>


                <br />
                {/* <p>You can also find us on</p> */}
            </div>
            
        </div>
    );
};
export default Signin;