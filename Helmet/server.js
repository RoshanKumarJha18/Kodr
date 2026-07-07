const express = require('express');
const app = express();
const helmet = require('helmet');

// Use Helmet to set security-related HTTP headers
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('<form method="POST" action="/submit"><input type="text" name="username"><button type="submit">Submit</button></form>');
  
});

app.post('/submit', (req, res) => {
    console.log(req.body); // Log the form data to the console
  res.send('Form submitted successfully!');
});




app.listen(3000, () => {
  console.log('Server is running on port 3000');
})