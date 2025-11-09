import express from 'express';
import cors from 'cors';
import usersRoute from './routes/users.js';


const app = express();

app.use(express.json());
app.use(cors());

app.use('/', usersRoute);

const PORT = 8800;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

