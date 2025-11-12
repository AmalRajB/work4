import React from 'react'
import Navbar from '../navbar/nav'


export const Contact = () => {
    const handleclick=()=>{
        const headingcolor = document.getElementById('h1');
        headingcolor.style.backgroundColor = 'lightblue'
        document.getElementById('msg').innerHTML = 'Hello from React! I love this page!';

    }
  return (
    <div>
        <Navbar />
      <div className="card mt-5 " style={{width:'31rem',height:'20rem',marginLeft:'35%'}} >
        <div className="card-body p-4" style={{textalign:'center' }}>
        <h1 id='h1' >this is the contact page</h1>
        <button style={{ marginLeft:'110px' }} onClick={handleclick}  className='btn btn-primary mt-5' >show enthusiasm</button>
        <p className='p-3' style={{marginLeft:'35px',fontWeight:'bold'}} id='msg' >click the button to see my enthusiasm</p>
        </div>
        </div>
    </div>
  )
  
}
export default Contact
