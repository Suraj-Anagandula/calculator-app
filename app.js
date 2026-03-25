const express = require('express');
const app = express();
app.use(express.urlencoded({extended:true}));
app.get('/',(req,res)=>res.send('<form method="POST" action="/add"><input name="a">+<input name=
app.post('/add',(req,res)=>res.send("Result: "+(Number(req.body.a)+Number(req.body.b))));
app.listen(3000);
