import express from 'express'
import { VikendicaController } from '../controllers/vikendica.controller'


const vikendicaRouter = express.Router()

vikendicaRouter.route('/getVikendice').get(
    (req, res) => new VikendicaController().getVikendice(req, res)
)

vikendicaRouter.route('/getVikendica/:name').get(
    (req, res) => new VikendicaController().getVikendica(req, res)
)

vikendicaRouter.route('/getVikendicaPlace/:name').get(
    (req, res) => new VikendicaController().getVikendicaPlace(req, res)
)

vikendicaRouter.route('/getOwnerVikendice/:owner').get(
    (req, res) => new VikendicaController().getOwnerVikendice(req, res)
)

vikendicaRouter.route('/updateInfo').post(
    (req, res) => new VikendicaController().updateInfo(req, res)
)

vikendicaRouter.route('/addVikendica').post(
    (req, res) => new VikendicaController().addVikendica(req, res)
)

vikendicaRouter.route('/delete').post(
    (req, res) => new VikendicaController().delete(req, res)
)

export default vikendicaRouter;