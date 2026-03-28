const {Schema, model} = require('../connection'); //.. means go back one level and then look for connection.js - relative path

const mySchema = new Schema({
    name: {type: String, require: true}, // required means that this field is mandatory and must be provided when creating a new document
    email: {type: String, unique: true},
    password: {type:String, require: true},
    city: {type: String, default: 'unknown'} // default will be used if no value is provided for the city field when creating a new document

}, {timestamps: true}); //timestamps is an option that adds createdAt and updatedAt fields to the schema

module.exports = model('users', mySchema);