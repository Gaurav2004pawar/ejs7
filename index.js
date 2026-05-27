const express = require('express');
const app = express();
const url = require("url");

// middleware
app.use(express.urlencoded({ extended: true }));

// static folder
app.use(express.static('public'));

// set ejs
app.set("view engine", "ejs");

// HOME PAGE
app.get("/", (req, res) => {
    res.render("form");
});

// HANDLE GET FORM
app.get("/getData", (req, res) => {

    const result = url.parse(req.url, true);

    console.log(result);

    // only one response
    res.render("result", {
        method: "GET",
        name: result.query.name,
        email: result.query.email
    });

});

// HANDLE POST FORM
app.post("/postData", (req, res) => {

    console.log(req.body);

    // only one response
    res.render("result", {
        method: "POST",
        name: req.body.name,
        email: req.body.email
    });

});

const port = 4000;

app.listen(port, () => {
    console.log(`server is running on ${port}`);
});