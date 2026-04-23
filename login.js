const express = require ('express');
const app = express();
const port = 3000;

app.use(express.static("C:\\Users\\LENOVO\\Desktop\\GROUP 5\\Login.html"));
app.listen(port,"localhost", (error)=> {
    if (error) {
        console.log("failure to start server");
    }
});

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.sendFile('C:\\Users\\LENOVO\\Desktop\\GROUP 5\\Login.html');
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'password') {
        res.send('Login successful!');
    }
}

