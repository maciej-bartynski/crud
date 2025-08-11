import express from 'express';
import helloRouter from '#src/api/hello/index.js';
import worldRouter from '#src/api/world/index.js';

const app = express();
app.use(express.json());

app.use('/hello', helloRouter);
app.use('/world', worldRouter);

app.get('/', (req, res) => {
    res.send({ message: 'Hello World!' });
});

export default app;