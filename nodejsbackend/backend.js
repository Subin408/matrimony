const express = require("express");
var mysql = require("mysql");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password",
  database: "matrimony",
});
con.connect((err) => {
  if (err) {
    res.send("error=>" + err);
  }
app.post("/register", (req, res) => {
  //console.log(JSON.stringify(req.body))
  let username = req.body.username;
  console.log(username);

  "this is" + " a string";

  let sql = "INSERT INTO `persons`(`username`,`password`,`mobilenumber`)VALUES('" + username + "','" + password + "','" + mobilenumber + "')";
   
      //res.send("Database connected successfully")
      con.query(sql, (err, result, fields) => {
        if (err) {
          res.send("error=>" + err);
        } else {
          res.send("result==>" + JSON.stringify(result));
        }
      });
    
  });
});

app.post("/login", (req, res) => {
  res.send("login");
});

app.listen(4000, () => {
  console.log("Server is running");
});
