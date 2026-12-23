
const Profile = require('../models/profileModel');

//create profile
const createProfile = async (req, res, next) => {
    try {
        const { name, email, phone, address } = req.body;

        const profile = await Profile.create({
            name,
            email,
            phone,
            address
        });

        res.status(201).json({
            success: true,
            message: "Profile created successfully",
            data: profile
        });

    } catch (error) {
        next(error);
    }
};


//get all profiles
const getProfiles = async (req, res, next) => {
    try {
        const profiles = await Profile.find();

        res.status(200).json({
            success: true,
            message: "Profiles fetched successfully",
            data: profiles
        });

    } catch (error) {
        next(error);
    }
};


// single
const getProfileById = async (req, res, next) => {
    try {
        const profile = await Profile.findById(req.params.id);

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: profile
        });

    } catch (error) {
        next(error);
    }
};


//  update
const updateProfile = async (req, res, next) => {
    try {
        const { name, email, phone, address } = req.body;

        const profile = await Profile.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, address },
            { new: true, runValidators: true }
        );

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: profile
        });

    } catch (error) {
        next(error);
    }
};


// delete
const deleteProfile = async (req, res, next) => {
    try {
        const profile = await Profile.findByIdAndDelete(req.params.id);

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile deleted successfully",
            data: profile
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createProfile,
    getProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
};
