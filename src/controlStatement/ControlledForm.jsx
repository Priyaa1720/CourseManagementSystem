import React, { useState } from 'react'

const ControlledForm = () => {
    let [formData,setFormData]=useState({
        username:"",
        email:"",
        password:"",
        confirmpassword:""
    });

    let {username,email,password,confirmpassword}=formData;

    let handleChange=(e)=>{
        let name=e.target.name;
        setFormData({...formData,[name]:e.target.value});
    }

    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log(formData);
        setFormData( { username:" ",
        email:"",
        password:"",
        confirmpassword:""});
    }
  return (
    <div>
      <form  action="" onSubmit={handleSubmit}>
        Username
        <input type='text' value={username} name="username" onChange={handleChange}/>
        <br/>
        Email
        <input type='email' value={email} name="email" onChange={handleChange}/>
        <br/>
        password
        <input type='password' value={password} name="password" onChange={handleChange}/>
        <br/>
        Confirmpassword
        <input type='password' value={confirmpassword} name="confirmpassword" onChange={handleChange}/>
        <br/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default ControlledForm;