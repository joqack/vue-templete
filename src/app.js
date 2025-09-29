import express from 'express';


let app = express();

app.get('/', (req, res) => {
    res.status(200);
    res.send('<h1>vue-template<h1>')
})

app.listen(3000, () => {
    console.log('please visit address: http://localhost:300');
});