import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import{BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
import Addproduct from './components/Addproduct';

function App() {
  return (
   <BrowserRouter>
     <div className="App">
      <header className="App-header">

       <h1 className='text-warning display-1'>DYL-STORE </h1>
       <marquee><h1 className='display-2 text-warning'>Come to Buy and Sell online</h1></marquee>
       
      </header>

      {/* navigation links */}
      <nav className='m-4 bg-dark text-warning'>
        <Link to="/" className='btn btn-dark mx-2'>Home</Link> | 
        <Link to="/addproduct" className='btn btn-dark mx-2'>Add Product</Link> |
        <Link to="/signup" className='btn btn-dark mx-2'>Signup</Link> |
        <Link to="/signin" className='btn btn-dark mx-2'>Sign In</Link>
        

      </nav>

    {/* Routes */}
    <Routes>
      {/* home or default page load when app opens */}
      <Route path='/' element ={<Getproduct />}/>

      <Route path='/addproduct' element = {<Addproduct />}/>
      <Route path='/signup' element={<Signup />}/>
      <Route path='/signin' element={<Signin />}/>
      <Route path='/makepayment' element={<Makepayment />} />
    </Routes>


   
    </div>
   </BrowserRouter>
  );
}

export default App;
