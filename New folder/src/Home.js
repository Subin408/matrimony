import "./Home.css";
import logovar from "./images/logo.svg";
import badgevar from "./images/badge.webp";
import ringvar from "./images/ring.webp";
import trophyvar from "./images/trophy.webp";
import shieldVAR from "./images/shield.webp";
import locationvar from "./images/location.webp";
import axios from "axios";
export default function Home() {

  //const username="abc"
  //const [varname,setVarName]=useState("value")

const[username, setUsername]=useState("ab");
const[password, setPassword]=useState("");
const[mobilenumber, setMobileNumber]=useState("");



  const handleClick = (e) => {
    const url = "http://localhost:4000/register";
    const data = {
      username: "abc",
      password: "xyz",
      mobilenumber: 123,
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
              <label>Matrimony Profile For</label>
              <select>
                <option>SELECT</option>
                <option>self</option>
                <option>friend</option>
                <option>relative</option>
              </select>
            </div>
            <div className="home_row2_inner_box_col2">
              <label>Name</label>
              <input type="text" placeholder="Name" />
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
              <img src={badgevar} alt="" />
            </div>

            <label>
              10+ years of service in helping Christians cherish the meaning of
              Happy marriage
            </label>
          </li>
          <li>
            <div>
              <img src={ringvar} alt="" />
            </div>
            <label>
              2 Lakh+ people have found their life partner using our services
            </label>
          </li>
          <li>
            <div>
              <img src={trophyvar} alt="" />
            </div>
            <label>
              2020's winner of 'India's Growth Champions Award' by The Economic
              Times
            </label>
          </li>
          <li>
            <div>
              <img src={shieldVAR} alt="" />
            </div>
            <label>
              1 Lakh+ genuine profiles with 100% verified phone numbers
            </label>
          </li>
          <li>
            <div>
              <img src={locationvar} alt="" />
            </div>
            <label>130+ branches across India to serve you better</label>
          </li>
        </ul>
      </div>
    </>
  );
}









