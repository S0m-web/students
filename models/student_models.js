const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {type: String, required: true},
    level: {type: String},
    age: {type: Number},
}, {collection: 'students',

})

const model = mongoose.model('Student', studentSchema);

module.exports = model;

