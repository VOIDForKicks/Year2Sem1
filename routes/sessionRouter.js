const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const pizzas = require('../models/session');

const pizzaRouter = express.Router();

pizzaRouter.route('/')
.get((req,res,next) => {
    res.end("Hello")
})
.post((req, res, next) => {
})
.put((req, res, next) => {
})
.delete((req, res, next) => {
});


pizzaRouter.route('/create')
.get((req,res,next) => {
    res.render('newsession.ejs', { title: 'Training Centre' });   
})

.post((req, res, next) => {
    sessions.create(req.body) 
    .then((sessioncreated) => { 
        sessions.find()
         .then((sessionsfound) => { 
            //console.log(sessionsfound)   
            res.render('currentsession',{'sessionlist' : sessionsfound, title:'All sessions'} );
        }, (err) => next(err))
    .catch((err) => next(err));
    }, (err) => next(err))
    .catch((err) => next(err));
})

.put((req, res, next) => {
    res.statusCode = 403;
    res.end('PUT operation not supported on /sessions/create');
})

.delete((req, res, next) => {
    res.statusCode = 403;
    res.end('Delete operation not  supported on /sessions/creste');
    
});


module.exports = sessionRouter;