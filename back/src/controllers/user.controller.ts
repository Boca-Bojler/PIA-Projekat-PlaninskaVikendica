import express from 'express'
import UserModel from '../models/user';


export class UserController {

    register = (req: express.Request, res: express.Response) => {
        
        let username = req.body.username
        let password = req.body.password
        let firstname = req.body.firstname
        let lastname = req.body.lastname
        let gender = req.body.gender
        let address = req.body.address
        let phone = req.body.phone
        let email = req.body.email
        let card = req.body.card
        let photo = req.body.photo
        let type = req.body.type
        UserModel.findOne({username}).then(user => {
            if(!user) {
                UserModel.findOne({email}).then(user => {
                    if(!user) {
                        let userObject = {
                            username,
                            password,
                            firstname,
                            lastname,
                            gender,
                            address,
                            phone,
                            email,
                            card,
                            photo,
                            type,
                            status : "na čekanju"
                        }
                        new UserModel(userObject).save().then(user => {
                            res.status(200).json({msg: "Uspešno ste poslali zahtev za registraciju. Molimo sačekajte na potvrdu administratora."})
                        }).catch(err => {
                            console.log(err)
                            res.status(500).json({msg: "Došlo je do greške prilikom registracije."})
                            })
                    }
                    else {
                       res.status(202).json({msg: "Već postoji korisnik unetom i-mejl adresom"})
                    }
                
                }).catch(err => {
                    console.log(err)
                })
            }
            else {
                res.status(203).json({msg: "Već postoji korisnik sa željenim korisničkim imenom"})
            }
        }).catch(err => {
            console.log(err)
        })
    }

    login = (req: express.Request, res: express.Response) => {

        let username = req.body.username
        let password = req.body.password
        UserModel.findOne({username, password}).then(user => {
            
            if(!user) {
                res.status(205).json(null)
                return
            }
            if(user.status == "na čekanju") {
                res.status(204).json(null)
            }
            else if(user.status == "deaktiviran") {
                res.status(206).json(null)
            }
            else if(user.status == "odbijen") {
                res.status(207).json(null)
            }
            else if(user.status == "aktiviran") {
                res.status(200).json(user)
            }
        }).catch(err => {
            console.log(err)
        })
    }

    getUser = (req: express.Request, res: express.Response) => {

        let username = req.params.username
        UserModel.findOne({username}).then(user => {
            res.json(user)
        }).catch(err => {
            console.log(err)
        })
    }

    changePassword = (req: express.Request, res: express.Response) => {

        let username = req.body.username
        let password = req.body.password
        UserModel.updateOne({username}, {password}).then(ok => {
            res.json({msg: "Lozinka promenjena"})
        }).catch(err => {
            console.log(err)
            res.json({msg: "Error"})
        })
    }

    getOwnerCnt = (req: express.Request, res: express.Response) => {

        UserModel.find({type : "vlasnik", status: "aktiviran"}).then(vlasnici => {
            let cnt = vlasnici.length
            res.json(cnt)
        }).catch(err => {
            console.log(err)
        })
    }

    updateInfo = (req: express.Request, res: express.Response) => {

        let username = req.body.username
        let firstname = req.body.firstname
        let lastname = req.body.lastname
        let address = req.body.address
        let phone = req.body.phone
        let email = req.body.email
        let card = req.body.card
        let photo = req.body.photo
        UserModel.findOne({email}).then(user => {
            if(user && user.username != username) {
                res.status(211).json({msg: "Željena i-mejl adresa je već iskorišćena"})
                return
            }
            UserModel.updateOne({username}, {firstname, lastname, address, phone, email, card, photo}).then(ok => {
                res.status(200).json({msg : "Podaci uspešno ažurirani"})
            }).catch(err => {
                console.log(err)
                res.status(210).json({msg : "Greška pri ažuriranju podataka"})
            })
        })
        
    }

    getAllUsers = (req: express.Request, res: express.Response) => {

        UserModel.find({}).then(users => {
            let data : any = []
            users.forEach(u => {
                data.push({
                    username : u.username,
                    firstname : u.firstname,
                    lastname : u.lastname,
                    email : u.email,
                    status : u.status
                })
            })
            res.json(data)
        }).catch(err => {
            console.log(err)
        })
    }

    adminUpdateInfo = (req: express.Request, res: express.Response) => {

        let username = req.body.username
        let password = req.body.password
        let firstname = req.body.firstname
        let lastname = req.body.lastname
        let address = req.body.address
        let phone = req.body.phone
        let card = req.body.card
        let photo = req.body.photo
        UserModel.updateOne({username}, {password, firstname, lastname, address, phone, card, photo}).then(ok => {
            res.status(200).json({msg : "Podaci uspešno ažurirani"})
        }).catch(err => {
            console.log(err)
            res.status(210).json({msg : "Greška pri ažuriranju podataka"})
        })
    }

    changeStatus = (req: express.Request, res: express.Response) => {

        let username = req.body.username
        let status = req.body.status

        UserModel.updateOne({username}, {status}).then(ok => {
            res.json({msg : "Status promenjen!"})
        }).catch(err => {
            console.log(err)
        })
    }
}