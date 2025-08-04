import UserPreference from "../models/UserPreference.js";


//create new booking
import UserPreference from "../models/UserPreference.js";

// Create new user preference
export const createUserPreference = async (req, res) => {
    console.log(req.body);

    const newUserPreference = new UserPreference(req.body);
    try {
        const savedPreference = await newUserPreference.save();
        res.status(200).json({
            success: true,
            message: 'Your preference is saved',
            data: savedPreference
        });
    } catch (err) {
        console.error('Error saving user preference:', err);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: err.message // Optional: for debugging
        });
    }
};

// Get user preference by userId
export const getUserPreference = async (req, res) => {
    const { userId } = req.params;

    try {
        const preference = await UserPreference.findOne({ userId });
        if (!preference) {
            return res.status(404).json({
                success: false,
                message: 'User preference not found'
            });
        }

        res.status(200).json({
            success: true,
            data: preference
        });
    } catch (err) {
        console.error('Error fetching user preference:', err);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: err.message
        });
    }
};
