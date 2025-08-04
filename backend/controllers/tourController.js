
import Tour from '../models/Tour.js'
import fs from 'fs';

// Create new tour with image upload
export const createTour = async (req, res) => {
  try {
    // If image is uploaded, multer saves it and you get req.file
    if (req.file) {
      req.body.photo = req.file.filename; // save filename to DB (or you can save full path)
    }

    const newTour = new Tour(req.body);
    const savedTour = await newTour.save();

    res.status(200).json({
      success: true,
      message: 'Successfully created',
      data: savedTour,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to Create. Try again', error: err.message });
  }
};

// Update tour with optional new image upload
export const updateTour = async (req, res) => {
  const id = req.params.id;

  try {
    if (req.file) {
      // Find existing tour to delete old image file if exists
      const existingTour = await Tour.findById(id);
      if (existingTour && existingTour.photo) {
        fs.unlink(`uploads/${existingTour.photo}`, (err) => {
          if (err) console.log('Failed to delete old image:', err);
        });
      }
      req.body.photo = req.file.filename;
    }

    const updatedTour = await Tour.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Successfully updated',
      data: updatedTour,
    });
  } catch (err) {
    console.error('Update Error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to update',
      error: err.message,
    });
  }
};
// delete tour
 export const deleteTour = async (req, res) => {
    try{
        const  id = req.params.id
        await Tour.findByIdAndDelete(id);
        
            res
            .status(200)
            .json({success:true,
             message:'Sucessfully deleted',
            
            });

    } catch (err){
        
        res
        .status(500)
        .json({success:false,
        message:"failed to delete",
        });
    }
 };
// get Single tour
 export const getSingleTour = async (req, res) => {
    try{
        const  id = req.params.id
        const tour = await Tour.findById(id).populate('reviews');
        
            res
            .status(200)
            .json({success:true,
             message:'Sucessfully found',
             data: tour,
            
            });

    } catch (err){
        
        res
        .status(404)
        .json({success:false,
        message:"not found",
        });
    }
 };
// getAll tour
export const getAllTour = async (req, res) => {
    const page = parseInt(req.query.page) || 0;
    const limit = 8; // Set how many tours per page

    try {
        const tours = await Tour.find({}).populate('reviews')
            .skip(page * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            count:tours.length,
            message: 'Successful',
            data: tours,
        });
    } catch (err) {
        res.status(404).json({
            success: false,
            message: 'Not found',
        });
    }
};
// get tour by serach 

export const getTourBySearch =  async (req,res) => {
    
    // 'i' means case sensetive
    const city = new RegExp(req.query.city, 'i')
    const distance = parseInt(req.query.distance)
    const maxGroupSize = parseInt(req.query.maxGroupSize)

    try {

        //gte means greater than equal
        const tours = await Tour.find({city,
            distance:{$gte:distance},
            maxGroupSize:{$gte:maxGroupSize} })
            .populate('reviews');
        res.status(200).json({
            success: true,
            message: 'Successful',
            data: tours,
        });


    } catch (error) {
        res.status(404).json({
            success: false,
            message: 'Not found',
        });
    }
}
// get Featured tour
export const getFeaturedTour = async (req, res) => {

    try {
        const tours = await Tour.find({featured:true})
        .populate('reviews')
        .limit(8);

        res.status(200).json({
            success: true,
  
            message: 'Successful',
            data: tours,
        });
    } catch (err) {
        res.status(404).json({
            success: false,
            message: 'Not found',
        });
    }
};

//get tour counts
export const getTourCount = async(req, res)=>{
    try {
        const tourCount = await Tour.estimatedDocumentCount()

        res.status(200).json({success:true,data:tourCount})
    } catch (err) {
        res.status(500).json({success:false,message:"failed to fetch"});
    }
}