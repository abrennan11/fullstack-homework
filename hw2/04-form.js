const port = process.env.PORT || 5001;

// http://localhost:5001/form should return a form with input elements for username, email, and submit button

// http://localhost:5001/submit should return all the data the user entered

const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: false }));

// retrieve the form for the user
app.get("/form", (req, res) => {
  res.status(200);
  res.type("html");
  res.send(`
    <form action="/submit" method="POST">
      <label for="username">Username</label>
      <input type="text" id="username" name="username">

      <label for="email">Email</label>
      <input type="email" id="email" name="email">

      <button type="submit">Submit</button>
    </form>
  `);
});

// handle form submission
app.all("/submit", (req, res) => {
  const data = req.method === "POST" ? req.body : req.query;

  res.status(200);
  res.type("html");
  res.send(`
    <p>Username: ${data.username || ""}</p>
    <p>Email: ${data.email || ""}</p>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
