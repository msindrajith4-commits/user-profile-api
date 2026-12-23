
const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    address: {
        type: String,
        required: true
    },

    profileImage: {
        type: String,
        default: ""
    }

}, { timestamps: true });

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;
