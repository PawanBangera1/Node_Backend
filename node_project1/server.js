const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());

let map = {};

let data=[
    "pawan",
]

app.get('/api/v1/',(req,res)=>{
    res.status(200).json({
        success: true,
        data: data,
        Message:"server is running"
    });
});

app.get('/api/v1/dashboard',(req,res)=>{
    res.status(200).json({
        success: true,
        Message:"Welcome to the dashboard"
    });
});

app.post('/api/v1/urlshorter', (req,res)=>{
    const { id, name, url: longUrl } = req.body;
    const shortUrl = Math.random().toString(36).substring(2, 10);
    map[shortUrl] = longUrl;
    data.push(name);
    res.status(200).json({
        success: true,
        data: {
            shortUrl,
            originalUrl: longUrl
        }
    });
});

app.get('/api/v1/:shortUrl', (req, res) => {
    const shortUrl = req.params.shortUrl;
    const longUrl = map[shortUrl];
    
    if (longUrl) {
        res.redirect(longUrl);
    } else {
        res.status(404).json({ success: false, Message: "URL not found" });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});