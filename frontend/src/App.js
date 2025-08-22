
import "./App.css";
export default function App() {
  return (
    <>
      <div className="login_inner">
        <div className="login_inner1">
          <div className="login_inner_row1">
            <label>Login</label>
            <button>X</button>
          </div>

          <div className="login_inner_row2">
            <label>Matrimony Id/Mobile No./E-mail</label>
            <input type="text"></input>
          </div>
          <div className="login_inner_row3">
            <label>Password</label>
            <input type="password"></input>
          </div>
          <div className="login_inner_row4">
            <input type="checkbox"></input>
            <label>Keep me logged in</label>
          </div>
          <div className="login_inner_row5">
            <button>LOGIN</button>
          </div>
          <div className="login_inner_row6">
            <label>Forgot Password? | Login Via OTP</label>
          </div>
        </div>
      </div>
    </>
  );
}