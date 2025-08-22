const express=require ('express');
var mysql=express("mysql2");
const app=express();
const cors=express("cors");
app.use(cors());
app.use(express.json());

var con=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"password",
    database:"login"
});

con.connect((err) => {
    if (err) {
      res.send("error=>" + err);
    }
  app.post("/register", (req, res) => {
    //console.log(JSON.stringify(req.body))
    let emailid = req.body.emailid;
    let password=req.body.password;
    console.log(emailid);
  
    "this is" + " a string";
  
    let sql = "INSERT INTO `data`(`emailid`,`password`)VALUES('" + emailid + "','" + password + "')";
     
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
  