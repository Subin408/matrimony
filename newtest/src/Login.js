import "./Login.css";
import axios from "axios";
import { useState } from "react";
export default function LogIn() {

    const[username, setUsername]=useState("ab");
    const[password,setPassword]=useState("");



    const handleClick=(e)=>{
      const url = "http://localhost:4000/register";
      const data = {
        emailid: "abc",
        password: "xyz",
      
      };
      const header = {};
      axios
        .post(url, data, header)
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    };
    

  return (
    <>
      <div className="login">
        <div className="login_row1">
          <label>X</label>
        </div>
        <div className="login_row2">
          <div className="login_row2_username">
            <label>X</label>
            <input type="text" placeholder="Email ID"></input>
          </div>
          <div className="login_row2_password">
            <label>X</label>
            <input type="password" placeholder="password"></input>
          </div>
          <label>Forget Password</label>
        </div>
        <div className="login_row3">
          <div>
            <label>LOGIN</label>
          </div>
        </div>
      </div>
    </>
  );
}
