
import express from 'express'
import { createTour, deleteTour, getAllTour, getFeaturedTour, getSingleTour, getTourBySearch, getTourCount, updateTour } from '../controllers/tourController.js'
import  upload  from '../middleware/upload.js';

const router = express.Router()

// Use upload.single('photo') for single image upload with form-data key "photo"
router.post('/', upload.single('photo'), createTour);
router.put('/:id', upload.single('photo'), updateTour);

//delete tour
router.delete('/:id',deleteTour);

//get single tour
router.get('/:id',getSingleTour);

//get all tour
router.get('/',getAllTour);

// get tour by search
router.get("/search/getTourBySearch",getTourBySearch);
router.get("/search/getFeaturedTours",getFeaturedTour);
router.get("/search/getTourCount",getTourCount);

export default router;