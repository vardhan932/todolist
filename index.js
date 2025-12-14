const express=require('express');
const cors=require('cors');
const app=express();//it is an instance of express
const mysql=require('mysql2');
app.use(cors({origin:'*'}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const bcrypt=require('bcrypt');
const db=mysql.createConnection(
     {
       host: 'localhost',
       user :'root',
       password :'gopi@3399',
       database : 'register'
     }  
);
db.connect((err)=>
{
     if(err)
     {
          console.log('error connecting to database',err);
          return;
     }
     console.log('connected to data base')
});
app.post('/user11/login', (req, res) => {
    const { email, password1 } = req.body;

    db.query("SELECT * FROM USER1 WHERE email = ?", [email], async (error, results) => {
        if (error) {
            console.log("Database error:", error);
            return res.status(500).json({ message: "Something went wrong" });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: "User not found" });
        }

        const user = results[0];

        // Compare hashed password
        const match = await bcrypt.compare(password1, user.password);
        if (match) {
            return res.status(200).json({ message: "Login successful" });
        } else {
            return res.status(401).json({ message: "Invalid password" });
        }
    });
});


app.post('/user11/root2', async (req, res) => {
  console.log(req.body);

  let { n1, email,password1 } = req.body;
  console.log('After assigning:', n1,password1);

  try {
        const hashpass = await bcrypt.hash(password1, 10);

        db.query(
            "INSERT INTO user1 (name,email, password) VALUES (?,?, ?)",
            [n1,email, hashpass],
            (error, result) => {
                if (error) {
                    console.log("Database error:", error);
                    return res.status(500).json("Something went wrong");
                }
                return res.status(200).json("User data inserted successfully");
            }
        );
    }catch (err) {
    console.log("Server error:", err);
    return res.status(500).json("server error");
  }
});
app.listen(3000,()=>
{
     console.log("server started in 3000");
})
// const express = require('express');
// const cors = require('cors');
// const mysql = require('mysql2');
// const bcrypt = require('bcrypt');

// const app = express();
// app.use(cors({ origin: '*' }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'gopi@3399',
//     database: 'register'
// });

// db.connect(err => {
//     if (err) {
//         console.log('Error connecting to database', err);
//         return;
//     }
//     console.log('Connected to database');
// });

// app.post('/user11/root2', async (req, res) => {
//     console.log('Request body:', req.body);

//     const { n1, email, password1 } = req.body;
//     console.log('After assigning:', n1, email1, password1);

   

//     try {
//         db.query(
//     "INSERT INTO user2 (name1, email, password1) VALUES (?, ?, ?)",
//     [n1, email1, hashpass],
//     (error, result) => {
//         if (error) {
//             console.log("Database error:", error);
//             return res.status(500).json("Something went wrong");
//         }
//         console.log("Insert successful:", result);
//         return res.status(200).json("User data inserted successfully");
//     }
// );

//     } catch (err) {
//         console.log("Server error:", err);
//         return res.status(500).json("Server error");
//     }
// });

// app.listen(3000, () => {
//     console.log("Server started on port 3000");
// });
// const express = require('express');
// const cors = require('cors');
// const mysql = require('mysql2');
// const bcrypt = require('bcrypt');

// const app = express();
// app.use(cors({ origin: '*' }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'gopi@3399',
//     database: 'register'
// });

// db.connect(err => {
//     if (err) {
//         console.error('Error connecting to database:', err);
//         return;
//     }
//     console.log('Connected to database');
// });

// app.post('/user11/root2', async (req, res) => {
//     console.log('Request body:', req.body);

//     const { n1, email1, password1 } = req.body;

//     // Validate input
//     if (!n1 || !email1 || !password1) {
//         return res.status(400).json({ error: "All fields are required" });
//     }

//     // Basic email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email1)) {
//         return res.status(400).json({ error: "Invalid email format" });
//     }

//     // Password length check
//     if (password1.length < 6) {
//         return res.status(400).json({ error: "Password must be at least 6 characters" });
//     }

//     try {
//         // Check if email already exists
       
//                 // FIXED: Changed email1 to email to match your table column
//                 db.query(
//                     "INSERT INTO user2 (name1, email, password1) VALUES (?, ?, ?)",
//                     [n1, email1, hashpass],
//                     (error, result) => {
//                         if (error) {
//                             console.error("Database error:", error);
//                             return res.status(500).json({ error: "Failed to register user" });
//                         }
//                         console.log("Insert successful:", result);
//                         return res.status(200).json({ 
//                             message: "User registered successfully",
//                             userId: result.insertId 
//                         });
//                     }
//                 );
//             }
        
//      catch (err) {
//         console.error("Server error:", err);
//         return res.status(500).json({ error: "Server error" });
//     }
// });

// app.listen(3000, () => {
//     console.log("Server started on port 3000");
// });