import express from 'express';
import posts from './routes/posts.js';


const port = 8000;
const app = express();

//Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Route Post
app.use('/api/posts', posts);


// Console PORT running 
app.listen(port, () => console.log(`server is running on port ${port}`));