const express = require("express");
const app = express();
const cors = require("cors");
const port = 3000;  
const snipptRouter = require("./routes/snippt")
;
app.use(cors());
app.use(express.json());

app.use("/api/snippt", snipptRouter);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});