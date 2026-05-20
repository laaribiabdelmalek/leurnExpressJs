import express from 'express'
import mongoose from 'mongoose'
import User from './mudols/user.model.js'
import router  from './routes/user.routes.js'

const app = express()

app.use(express.json());

app.use('/api/user' ,router)




//connect to database
mongoose.connect('mongodb+srv://LaaribiAbdelmalek:dLiuEuHGSP1vxz1Z@cluster0.x94lrcw.mongodb.net/test?appName=Cluster0')
  .then(() =>{
     console.log('Connected databese!')}
)
  .catch(() => {
    console.log('Connected databese errore')}
);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
});

app.get('/test' ,(req ,rep)=>{
    rep.send("test nodemon");
})

