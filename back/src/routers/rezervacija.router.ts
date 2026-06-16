import express from 'express'
import { RezervacijaController } from '../controllers/rezervacija.controller';


const rezervacijaRouter = express.Router()

rezervacijaRouter.route('/getRezervacije').get(
    (req, res) => new RezervacijaController().getRezervacije(req, res)
)

rezervacijaRouter.route('/reserve').post(
    (req, res) => new RezervacijaController().reserve(req, res)
)

rezervacijaRouter.route('/getTouristRezervacije/:tourist').get(
    (req, res) => new RezervacijaController().getTouristReservations(req, res)
)

rezervacijaRouter.route('/getOwnerRezervacije/:owner').get(
    (req, res) => new RezervacijaController().getOwnerReservations(req, res)
)

rezervacijaRouter.route('/accept').post(
    (req, res) => new RezervacijaController().accept(req, res)
)

rezervacijaRouter.route('/reject').post(
    (req, res) => new RezervacijaController().reject(req, res)
)

export default rezervacijaRouter;