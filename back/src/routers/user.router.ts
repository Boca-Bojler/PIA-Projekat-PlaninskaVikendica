import express from 'express'
import { UserController } from '../controllers/user.controller'

const userRouter = express.Router()

userRouter.route('/register').post(
    (req, res) => new UserController().register(req, res)
)

userRouter.route('/login').post(
    (req, res) => new UserController().login(req, res)
)

userRouter.route('/getUser/:username').get(
    (req, res) => new UserController().getUser(req, res)
)

userRouter.route('/changePassword').post(
    (req, res) => new UserController().changePassword(req, res)
)

userRouter.route('/getOwnerCnt').get(
    (req, res) => new UserController().getOwnerCnt(req, res)
)

userRouter.route('/updateInfo').post(
    (req, res) => new UserController().updateInfo(req, res)
)

userRouter.route('/getAllUsers').get(
    (req, res) => new UserController().getAllUsers(req, res)
)

userRouter.route('/adminUpdateInfo').post(
    (req, res) => new UserController().adminUpdateInfo(req, res)
)

userRouter.route('/changeStatus').post(
    (req, res) => new UserController().changeStatus(req, res)
)


export default userRouter
