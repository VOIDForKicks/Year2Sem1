const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const trainings = require('../models/training');

const trainingRouter = express.Router();

trainingRouter.route('/')
.get((req,res,next) => {
    res.end("Hello")
})
.post((req, res, next) => {
})
.put((req, res, next) => {
})
.delete((req, res, next) => {
});


trainingRouter.route('/create')
.get((req,res,next) => {
    res.render('newsession.ejs', { title: 'Session registration' });   
})

.post((req, res, next) => {
    trainings.create(req.body) 
    .then((trainingcreated) => { 
        trainings.find()
         .then((trainingsfound) => { 
            //console.log(sessionsfound)   
            res.render('currenttraining',{'traininglist' : trainingsfound, title:'All sessions'} );
        }, (err) => next(err))
    .catch((err) => next(err));
    }, (err) => next(err))
    .catch((err) => next(err));
})

.put((req, res, next) => {
    res.statusCode = 403;
    res.end('PUT operation not supported on /trainings/create');
})

.delete((req, res, next) => {
    res.statusCode = 403;
    res.end('Delete operation not supported on /trainings/create');
    
});


module.exports = trainingRouter;