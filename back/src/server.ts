import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './routers/user.router';
import vikendicaRouter from './routers/vikendica.router';
import rezervacijaRouter from './routers/rezervacija.router';

const app = express();
app.use(cors());
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb', extended: true}))


mongoose.connect('mongodb://localhost:27017/planinskaVikendica')
const connection = mongoose.connection;
connection.once('open', ()=> {
    console.log("db connected")
})

const router = express.Router();
router.use('/users', userRouter)
router.use('/vikendice', vikendicaRouter)
router.use('/rezervacije', rezervacijaRouter)


app.use('/', router)
app.listen(4000, () => console.log(`Express server running on port 4000`));