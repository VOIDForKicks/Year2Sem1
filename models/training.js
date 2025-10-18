const mongoose = require('mongoose');
const Schema = mongoose.Schema;

require('mongoose-currency').loadType(mongoose);
var Currency = mongoose.Types.Currency;


var trainingSchemaful = new Schema({
    name: {
        type: String,
        required: true,
    },
    id: {
        type: String,
        min: 10,
        max: 10,
        required: true
    },
    cardDetails: {
        type: String,
        required: true
    },
    sessionTime: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});
var training = mongoose.model('training', trainingSchemaful);

module.exports = training;