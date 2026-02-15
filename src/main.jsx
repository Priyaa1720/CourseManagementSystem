import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import FormEx from "./controlStatement/FormEx";
import LoginForm from "./controlStatement/LoginForm";
import ClassWork from "./controlStatement/ClassWork";
import UncontrolledForm from "./Uncontrolstatement/UncontrolledForm";
import ControlledForm from "./controlStatement/ControlledForm";
import { Toaster } from "react-hot-toast";
import AuthContext from "./context/AuthContext";

let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <AuthContext>
     <Toaster/>
       <App />
    {/* // <FormEx/>
   // <LoginForm/>
   // <ClassWork/>
   // <UncontrolledForm/>
    // <ControlledForm/> */}
    </AuthContext>
  
);