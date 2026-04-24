import "bootstrap/dist/css/bootstrap.min.css";// used for UI styling
import axios from "axios";//used for api access
import {useState, useEffect} from "react";//used for state management
import { useNavigate} from "react-router-dom"; //used for navigation


const Getproduct = () => {
    //initialize the hooks
    const [products, setProduct] = useState([])//by default it's an empty array
    const [loading, setLoading] = useState("")//used for upldating the loading message
    const [error, setError] = useState("") //for error message

    //hook for navigation
    const navigation = useNavigate()

    //variable to specify where image are located in database
    const img_url = "https://bahati.alwaysdata.net/static/images/"



    //function to help retrieve the data 
    const getproducts = async() => {

        setLoading("please wait, we are retrieving the products...");
        try {
            const response = await axios.get("https://bahati.alwaysdata.net/api/get_product_details")

            setProduct(response.data)
            setLoading("")
        } catch(error) {
            setLoading(" ")
            setError("There was an error")
        }

    }


    //function to call getproducts() function
    useEffect(() => {
        getproducts()
    }, []); //useEffect hooks make the getproduct() to run only oonce which only runs when component has been fully load/ has finished loading


    return(
        <div className="row bg-dark text-white">
            
             <u><h1 className="display-3 text-warning">Welcome to my Homepage</h1></u>   


            <h3 className="mt-5">Available Products</h3>
            {/* binding success and error messages */}
            {loading && <p className="text-dark">{loading}</p>}
            {error && <p className="text-warning">{error}</p>}


            {products.map( (product) => (
              <div className="col-md-3 justify-content-center mb-3 bg-dark text-white" key={product.id}>
                {/* card to display the product on the page */}
                 <div className="card shadow card-margin">
                    <img
                        src={img_url + product.product_photo} 
                        alt={product.product_name}
                        className="product_img mt-4"
                        height={300}
                        width={330}
                    />
                    <div className="card-body">
                        <h5 className="mt-2">{product.product_name}</h5>
                        <p className="text-muted">{product.product_description}</p>
                        <p className="text-warning">Ksh {product.product_cost}</p>
                        <br />

                        <button 
                        className="btn btn-dark mt-2 w-100 text white"
                         onClick={() => navigation("/makepayment", {state: {product}})}>
                            Purchase Now</button>
                    </div>
                </div>

            </div>
           ))}
        </div>
    );
};
export default Getproduct;                                     