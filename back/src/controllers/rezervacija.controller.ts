import express from 'express'
import RModel from '../models/rezervacija';


export class RezervacijaController {

    getRezervacije = (req: express.Request, res: express.Response) => {

        RModel.find({status : "prihvaćeno"}).then(rezervacije => {
            res.json(rezervacije)
        }).catch(err => {
            console.log(err)
        })
    }

    reserve = (req: express.Request, res: express.Response) => {

        let name = req.body.name
        let reserveDate = new Date()
        let start = new Date(req.body.start)
        let end = new Date(req.body.end)
        let price = req.body.price
        let tourist = req.body.tourist
        let disclaimer = req.body.disclaimer
        let adultCnt = req.body.adultCnt
        let childCnt = req.body.childCnt
        let owner = req.body.owner

        let rezervacijaObject = {

            name,
            reserveDate,
            start,
            end,
            guest : tourist,
            adultCnt,
            childCnt,
            disclaimer,
            price,
            status : "na čekanju",
            owner
        }

        RModel.find({name, status: "prihvaćeno"}).then(reservations => {
            let taken = false
            reservations.forEach(r => {
                if(r.start && r.end) {
                    if((r.start >= start && r.start <= end) || (start >= r.start && start <= r.end)) {
                        taken = true
                    }
                }
            })
            if(taken) {
                res.status(230).json({msg : "Vikendica zauzeta u željenom terminu!"})
                return
            }
            new RModel(rezervacijaObject).save().then(ok => {
                res.status(200).json({msg : "Vikendica rezervisana!"})
            }).catch(err => {
                console.log(err)
                res.status(231).json({msg : "Greška pri pravljenju rezervacije!"})
            })
        }).catch(err => {
            console.log(err)
            res.status(232).json({msg : "Greška!"})
        })
    }

    getTouristReservations = (req: express.Request, res: express.Response) => {

        let tourist = req.params.tourist
        RModel.find({guest : tourist, start: {$gte : new Date()} }).then(rezervacije => {
            res.json(rezervacije)
        }).catch(err => {
            console.log(err)
        })
    }

    getOwnerReservations = (req: express.Request, res: express.Response) => {

        let owner = req.params.owner
        RModel.find({owner, status : "na čekanju"}).sort({start : "asc"}).then(rezervacije => {
            res.json(rezervacije)
        }).catch(err => {
            console.log(err)
        })
    }

    accept = (req: express.Request, res: express.Response) => {

        let _id = req.body._id

        RModel.updateOne({_id}, {status : "prihvaćeno"}).then(ok => {
            res.status(200).json({msg : "Ok"})
        }).catch(err => {
            console.log(err)
        })
    }

    reject = (req: express.Request, res: express.Response) => {

        let _id = req.body._id
        let reason = req.body.reason

        RModel.updateOne({_id}, {status : "odbijeno", reason}).then(ok => {
            res.status(200).json({msg : "Ok"})
        }).catch(err => {
            console.log(err)
        })
    }
}