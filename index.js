require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const passport = require('passport');
const morgan = require('morgan');
const moviesRouter = require('./routes/movies');

require('./config/passport')(passport);

const app = express();
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(passport.initialize());

app.use('/movies', moviesRouter);

app.get('/', (req, res) => res.json({ message: 'myFlix API (minimal)' }));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
