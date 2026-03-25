const express = require('express');
const connectDB = require('./connect');
const urlRoutes = require('./routes/url');
const URL = require('./models/url');

const app = express();
const port = 8001;
const cors = require('cors');
app.use(cors());
app.use(express.json());

connectDB('mongodb://localhost:27017/urlshortener')
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Failed to connect to MongoDB', err);
    });

app.use('/url', urlRoutes);


app.get('/:shortid', async (req, res) => {
    const shortId = req.params.shortid;

    const entry = await URL.findOneAndUpdate(
        { shortid: shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        },
        { new: true }
    );

    if (!entry) {
        return res.status(404).send("URL not found");
    }

    res.redirect(entry.redirecturl); 
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});