const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
    className: {type: String, required: true},
    studentSchema:[String],
    courses: [String],
    dateCreated: {type: Date, default: Date.now ()},
}, {collection: 'classes',

})

const model = mongoose.model('Class', classSchema);

module.exports = model;