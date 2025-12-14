const express=require('express');
const app=express();
const mysql=require('mysql2');

const cors=require('cors');
app.use(cors());
app.use(express.json())
const db=mysql.createConnection({
    host : 'localhost',
    user :'root',
    password : 'gopi@3399',
    database : 'register'

}


);
db.connect((err)=>
{
    if(err)
    {
    console.log(err);
    return;
    }

else
{
    console.log("successfully connected")
}

});app.get('/', (req, res) => {
  db.query("SELECT * FROM todolist", (err, result) => {
    if (err) {
      console.log('Database error', err);
      return res.status(500).json({ message: "Database error" });
    }
    // Send the result as JSON
    res.json(result);
  });
});



app.post('/addtodolist',(req,res)=>
{
  console.log(req.body);
  const text1=req.body.text;
 
  db.query("insert into todolist(itemdesc) values(?)",[text1],(err,result)=>
{
    if(err)
    {
        console.log('data not inserted successfutl');
      return res.status(500).json({ message: "Database error" });

    }
      res.json({ id: result.insertId, message: "Todo added successfully" });
    
});

  
});
app.listen(3000,()=>
{
    console.log('i am in server 3000');
});