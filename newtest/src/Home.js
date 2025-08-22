import "./Home.css";
import logovar from "./images/logo.svg";
import Badgevar from "./images/Badge.webp";
import Ringvar from "./images/Badge.webp";
import Trophyvar from "./images/Trophy.webp";
import Shieldvar from "./images/Shield.webp";
import Locationvar from "./images/Location.webp";
import axios from "axios";
import { useState } from "react";
export default function Home() {

  //const username="abc"
  //const [varname,setVarName]=useState("value")

const[username, setUsername]=useState("ab");
const[password, setPassword]=useState("");
const[mobilenumber, setMobileNumber]=useState("");



  const handleClick = (e) => {
    const url = "http://localhost:4000/register";
    const data = {
      username: username,
      password: password,
      mobilenumber: mobilenumber,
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
      <div className="home_row1">
        <div className="home_row1_left">
          <img src={logovar} alt="" />
          <div className="home_row1_left_labels">
            <label>Christian Matrimony.com</label>
            <label>Matrimony Group</label>
          </div>
        </div>
        <div className="home_row1_right">
          <label>Already A Member?</label>
          <button>LogIn</button>
        </div>
      </div>
      <div className="home_row2">
        <div className="home_row2_inner">
          <label className="home_row2_inner_title">
            No. 1 and official matrimony service exclusively for Christians
          </label>
          <label className="home_row2_inner_title2">
            Meet your Christian soulmate here!
          </label>
          <div className="home_row2_inner_box">
            <div className="home_row2_inner_box_col1">
              <label>Username</label>
              <input value={username}
              onChangeCapture={(e)=>{setUsername(e.target.value)}}
              type="text" placeholder="username" />
            </div>
            <div className="home_row2_inner_box_col2">
              <label>password</label>
              <input type="password" placeholder="password" />
            </div>
            <div className="home_row2_inner_box_col3">
              <label>Mobile Number</label>
              <input type="text" placeholder="Mobile Number" />
            </div>
            <button
              onClick={(e) => {
                handleClick(e);
              }}
            >
              Register
            </button>
          </div>
          <label className="home_row2_inner_footer">
            By clicking on Register Free, you agree to
            <span> Terms & Conditions</span> and<span> Privacy Policy</span>
          </label>
        </div>
      </div>

      <div className="home_row3">
        <ul>
          <li>
            <div>
              <img src={Badgevar} alt="" />
            </div>

            <label>
              10+ years of service in helping Christians cherish the meaning of
              Happy marriage
            </label>
          </li>
          <li>
            <div>
              <img src={Ringvar} alt="" />
            </div>
            <label>
              2 Lakh+ people have found their life partner using our services
            </label>
          </li>
          <li>
            <div>
              <img src={Trophyvar} alt="" />
            </div>
            <label>
              2020's winner of 'India's Growth Champions Award' by The Economic
              Times
            </label>
          </li>
          <li>
            <div>
              <img src={Shieldvar} alt="" />
            </div>
            <label>
              1 Lakh+ genuine profiles with 100% verified phone numbers
            </label>
          </li>
          <li>
            <div>
              <img src={Locationvar} alt="" />
            </div>
            <label>130+ branches across India to serve you better</label>
          </li>
        </ul>
      </div>
    </>
  );
}









