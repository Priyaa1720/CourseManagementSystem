import React, { useRef } from "react";

function UncontrolledForm() {

  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      name: nameRef.current.value,
      email: emailRef.current.value
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input type="text" ref={nameRef} placeholder="Enter Name" />

      <input type="email" ref={emailRef} placeholder="Enter Email" />

      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledForm;