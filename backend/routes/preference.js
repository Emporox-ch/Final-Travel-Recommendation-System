import express from "express";
import Preference from "../models/Preference.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { user, preferences } = req.body;
    const updatedPref = await Preference.findOneAndUpdate(
      { userId: user },
      preferences,
      { new: true, upsert: true } // Return updated doc, create if not found
    );

    res.status(200).json({
      success: true,
      message: "Preference saved/updated successfully",
      data: updatedPref,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.get("/:uid", async (req, res) => {
  const uid = req.params.uid;

  Preference.findOne({
    userId: uid,
  })
  .then(result => {
    if (result){
        console.log(result);
        res.status(200).json({
            success: true,
            message: "Preference fetched successfully",
            data: result,
          });
    }
  })
  .catch(error => {
    console.log(error);
    res.status(500).json({
        success: false,
        message: "Internal server error",
      });
  })
});

export default router;
