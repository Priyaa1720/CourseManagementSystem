import React, { useState } from 'react';
const FormEx=()=>{
    const [name,setname]=useState("");
    const[fullName,setFullname]=useState();
    const inputEvent=(event)=>{ 
        setname(event.target.value);
    }
    const onSubmit=()=>{
        console.log(name);
        setFullname(name)
    }
   return( 
   <>
    <h1>Hello {fullName}</h1>
    <input 
    type='text' 
    placeholder='Enter your name'
    onChange={inputEvent}
    value={name}
    />
    <button onClick={onSubmit}>Click Me😍</button>
    </>
   )
}
export default FormEx;