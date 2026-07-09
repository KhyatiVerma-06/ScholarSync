import Activity from "../models/activityModel.js";

/* ==========================================
   Get Recent Activities
========================================== */

export const getActivities = async (req, res) => {

    try {

        const activities = await Activity.find()
            .sort({ createdAt: -1 })
            .limit(10);

        res.status(200).json({
            success: true,
            count: activities.length,
            data: activities
        });

    }

    catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};