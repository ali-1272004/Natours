const express = require("express");
const app = express();

// app.get("/", (req, res) => {
//   // res.status(200).send("hello to our new server")
//   res.status(200).json({ message: "hello to our new server", app: "natours" });
// });
// app.post('/',(req,res)=>{
//     res.send('you can post to this route')
// })

const port = 3000;
app.listen(port, () => {
  console.log(`server runs on port ${port} 👌`);
});
