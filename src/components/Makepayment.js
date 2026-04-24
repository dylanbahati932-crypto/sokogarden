import "bootstrap/dist/css/bootstrap.min.css";
import { useState} from "react";//used for state management
import { useLocation } from "react-router-dom";
import axios from "axios";

const Makepayments = () => {
    // extract the data received from a product using useLocation
    const {product} = useLocation().state || {};

    // hooks to call phone number
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");


    // function to help submit transaction details
    const submit= async (e) => {
        e.preventDefault();

        // update the message to loading...
        setMessage("please wait as we process!");

        // store the updated hooks in a variable
        const data = new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost);


        // post data to api
        const response = await axios.post("https://bahati.alwaysdata.net/api/mpesa_payment", data);

        //set message to show the transaction status
        setMessage("please complete payment on your phone");

    }






    return(

        <div className="container">
            <h1>LIPA NA MPESA</h1>
            <p className="text-warning">Product Name: {product.product_name}</p>
            <p className="text-warning">Product Cost: {product.product_cost}</p>



            {/* form */}
            <form onSubmit={submit}>
                {message} <br />

                {/* input fields */}
                <input
                    type="text"
                    placeholder="Enter the phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <br />

                {/* button*/}
                <button
                    className="btn btn-dark"
                >Make Payment</button>    
            </form>

        </div>
    );
};
export default Makepayments;