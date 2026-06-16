import express from 'express'
import VModel from '../models/vikendica';


export class VikendicaController {

    getVikendice = (req: express.Request, res: express.Response) => {

        VModel.find().then(vikendice => {
            let data : any = []
            vikendice.forEach(v => {
                data.push({
                    name : v.name,
                    place : v.place,
                    reviews : v.reviews
                })
            })
            res.json(data)
        }).catch(err => {
            console.log(err)
        })
    }

    getVikendica = (req: express.Request, res: express.Response) => {

        let name = req.params.name
        VModel.findOne({name}).then(vikendica => {
            res.json(vikendica)
        }).catch(err => {
            console.log(err)
        })
    }

    getVikendicaPlace = (req: express.Request, res: express.Response) => {

        let name = req.params.name
        VModel.findOne({name}).then(vikendica => {
            let place = vikendica?.place
            res.json(place)
        }).catch(err => {
            console.log(err)
        })
    }

    getOwnerVikendice = (req: express.Request, res: express.Response) => {

        let owner = req.params.owner
        VModel.find({owner}).then(vikendice => {
            res.json(vikendice)
        }).catch(err => {
            console.log(err)
        })
    }

    updateInfo = (req: express.Request, res: express.Response) => {

        let oldName = req.body.oldName
        let name = req.body.v.name
        let place = req.body.v.place
        let phone = req.body.v.phone
        let services = req.body.v.services
        let adultPrice = req.body.v.adultPrice
        let adultPriceSummer = req.body.v.adultPriceSummer
        let childPrice = req.body.v.childPrice
        let childPriceSummer = req.body.v.childPriceSummer
        let gallery = req.body.v.gallery
        VModel.findOne({name}).then(vikendica => {
            if(vikendica && oldName != name) {
                res.status(220).json({msg: "Već postoji vikendica sa željenim imenom"})
                return
            }
            VModel.updateOne({name : oldName}, {name, place, phone, services, adultPrice, adultPriceSummer, childPrice, childPriceSummer, gallery})
            .then(vikendice => {
                res.status(200).json({msg : "Podaci uspešno ažurirani!"})
            }).catch(err => {
                console.log(err)
                res.status(215).json({msg : "Greška pri ažuriranju podataka!"})
            })
        }).catch(err => {
            console.log(err)
            res.status(222).json({msg : "Greška"})
        })
    }

    addVikendica = (req: express.Request, res: express.Response) => {

        let owner = req.body.owner
        let name = req.body.v.name
        let place = req.body.v.place
        let phone = req.body.v.phone
        let services = req.body.v.services
        let adultPrice = req.body.v.adultPrice
        let adultPriceSummer = req.body.v.adultPriceSummer
        let childPrice = req.body.v.childPrice
        let childPriceSummer = req.body.v.childPriceSummer
        let gallery = req.body.v.gallery

        let vikendicaObject = {
            name,
            place,
            reviews : [],
            adultPrice,
            adultPriceSummer,
            childPrice,
            childPriceSummer,
            services,
            phone,
            gallery,
            owner
        }
        VModel.findOne({name}).then(vikendica => {
            if(vikendica) {
                res.status(220).json({msg: "Već postoji vikendica sa željenim imenom"})
                return
            }
            new VModel(vikendicaObject).save().then(ok => {
                res.status(200).json({msg: "Vikendica uspešno dodata"})
            }).catch(err => {
                console.log(err)
                res.status(221).json({msg: "Greška pri dodavanju vikendice"})
            })
        }).catch(err => {
            res.status(222).json({msg: "Greška"})
        })
    }

    delete = (req: express.Request, res: express.Response) => {

        let name = req.body.name
        VModel.deleteOne({name}).then(ok => {
            res.json({msg: "Vikendica izbrisana!"})
        }).catch(err => {
            console.log(err)
            res.json({msg: "Greška pri brisanju vikendice!"})
        })
    }

}