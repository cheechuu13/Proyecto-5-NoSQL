const express = require("express");
const { connect } = require("./utils/db");

connect();

const server = express();

server.use(express.json());

server.use("/movies", require("./routes/movie.routes"));

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});