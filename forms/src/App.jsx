import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';



  // useState hook creates a state variable to store form input values
  // inputData: current state object containing username and email
  // setInputData: function to update the state
  // Initial value: empty strings for both fieldnnn
function App() {
  const [inputData, setInputData] = useState({
    username:"",
    email:"",
    phone:"",
    age:"",
    address:"",
    Interests:[],
    gender:"",
    password:"",
    confirmpassword:"",


  })
  //state for storing validation errors
const [errors, setErrors] = useState({})
// validation function


const validationform =()=>{
  const newErrors ={}
   //check username empty or not
  if(!inputData.username.trim()){
    newErrors.username = 'username is required'
  }

//check email empty or not
if(!inputData.email.trim()){
    newErrors.email = 'email is required'
  }
  //check email format using regular expression

  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputData.email)){
    newErrors.email = 'enter a valid email address '
}
//CHECK PHONE NUMBER EMPTY OR NOT
 // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(inputData.phone)) {
      newErrors.phone = "Invalid phone number. Must be 10 digits and start with 6-9.";
    }
    //age validation
     if (!inputData.gender){ newErrors.gender = "Gender is required"};
    if (!inputData.age)  newErrors.age = "Age is required";
    else if (inputData.age < 13) {newErrors.age = "Age must be 13 or above"};
    if (inputData.Interests.length === 0)
      newErrors.Interests = "Select at least one interest";

    
    //address validation
     if(!inputData.address.trim()){
    newErrors.address = 'address must contain at least 10';
  }

    // Password validation
    const passwordRegex = /^.{8,}$/;
    if (!passwordRegex.test(inputData.password)) {
      newErrors.password =
        "Password must be at least 8 characters ";
    }
    // Confirm Password
    if (inputData.password !== inputData.confirmpassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

//store errors in state
setErrors(newErrors)
return Object.keys(newErrors).length === 0;
}

//  const handleData =(e)=>{
//   console.log(e.target);
//   setInputData(e.target.value)
const handleData= (e)=>{
  const {name,value}=e.target;
  setInputData({...inputData,[name]:value})
}
  
const handleSubmit= (e)=>{
  e.preventDefault()
  if (validationform()){
localStorage.setItem('userData',JSON.stringify(inputData))

alert('form submited successfully')
  }
  
}
 // Store form data in browser's localStorage
    // localStorage.setItem(key, value) saves data
    // JSON.stringify() converts the object into text so it can be stored
    // Key: 'userData' - identifies where the data is stored
  

  // ============================================
  // EVENT HANDLER - Remove data from storage
  // ============================================
  // This function deletes the stored data from localStorage
  // localStorage.removeItem(key) removes data by its key
  const removeData = () => {
    localStorage.removeItem('userData')
  }

  // ============================================
  // RETRIEVE DATA FROM STORAGE (runs on page load)
  // ============================================
  // localStorage.getItem('userData') retrieves the stored data (if it exists)
  // JSON.parse() converts the text back into a JavaScript object
  // This line runs every time the component loads
  const userdata =JSON.parse (localStorage.getItem('userData'))
  console.log(userdata)



  return (
    <>
  {/* <h1>name:{inputData.username}</h1>
  <h1>email:{inputData.email}</h1> */}

    {/* we can see what i type in  the input box*/}
   <form style={{backgroundColor:"pink",
     margin: "auto",
   padding: "10px",
   textAlign: "center",
   width: "100%",
   maxWidth: "480px"
   }} onSubmit={handleSubmit}>
    <h1>Registrationform Validation</h1>
  
   <input type="text"
        value={inputData.username} 
    //  onChange={(e)=>setInputData({...inputData,username:e.target.value})}
        placeholder='enter your name'
        name='username'
        onChange={(e)=>handleData(e)}/>
        {errors.username && (<p style={{color:'red'}}>{errors.username}</p>)}
  <br /><br />

   <input type="text" 
      value={inputData.email} 
      placeholder='enter your email'
      name='email'
      onChange={(e)=>handleData(e)}    />
      {errors.email && (<p style={{color:'red'}}>{errors.email}</p>)}
  {/* onChange={(e)=>setInputData({...inputData,email:e.target.value})} */}
 <br /><br />
    <input type="number"
    value= {inputData.phone}
    placeholder="Enter your phone number"
    name='phone'
    onChange={(e)=>handleData(e)}/>
     
     {errors.phone && (<p style={{color:'red'}}>{errors.phone}</p>)}
     <br /><br />
     
     <input type="number"
    value= {inputData.age}
    placeholder="Enter your age"
    name='age'
    onChange={(e)=>handleData(e)}/>
     
     {errors.age && (<p style={{color:'red'}}>{errors.age}</p>)}
     <br /><br />
           <select
      name="gender"
      value= {inputData.gender}
      
         onChange={(e)=>handleData(e)}
      >
        <option value="">Select gender</option>
        <option  value= {inputData.male}>Male</option>
        <option value= {inputData.female}>Female</option>
        <option value= {inputData.other}>Other</option>
      </select>
      {errors.gender && <p style={{ color: "red" }}>{errors.gender}</p>}
     <br /><br />
    {/* Interests */}
      <label>Interests:</label>
      <div>
        <label>
          <input
            type="checkbox"
            value={inputData.sports}
          onChange={(e)=>handleData(e)}
          />
          Sports
        </label>

        <label>
          <input
            type="checkbox"
           value= {inputData.music}
           onChange={(e)=>handleData(e)}
          />
          Music
        </label>

        <label>
          <input
            type="checkbox"
            value={inputData.coding}
           onChange={(e)=>handleData(e)}
          />
          Coding
        </label>

        <label>
          <input
            type="checkbox"
            value={inputData.travel}
             onChange={(e)=>handleData(e)}
          />
          Travel
        </label>
      </div>
      {errors.interests && (
        <p style={{ color: "red" }}>{errors.interests}</p>
      )}

     
     
<br></br>
   
  
  <input type="text"
    value= {inputData.address}
    placeholder="Enter your address"
    name='address'
    onChange={(e)=>handleData(e)}/>
     
     {errors.address && (<p style={{color:'red'}}>{errors.address}</p>)}
<br></br>
  <input type="number"
    value= {inputData.password}
    placeholder="Enter your password"
    name='password'
    onChange={(e)=>handleData(e)}/>
     
     {errors.password && (<p style={{color:'red'}}>{errors.password}</p>)}
     <br /><br />


     <input type="number"
    value= {inputData.confirmpassword}
    placeholder="Enter your confirm password"
    name='confirmpassword'
    onChange={(e)=>handleData(e)}/>
     
     {errors.confirmpassword && (<p style={{color:'red'}}>{errors.confirmpassword}</p>)}
     <br /><br />
  <br /><br />
    <button on type='submit'>submit</button>
    </form >

    <br /><br />
    {/* Delete button - removes stored data when clicked */}
      {/* onClick runs the removeData function */}
      <button onClick={removeData}>remove data from localStorage</button>
      {/* <h1> {userdata ?userdata.username: ''}</h1>
      <h1> {userdata ?userdata.email: ''}</h1> */}
    
    
    </>
  )
}

export default App
