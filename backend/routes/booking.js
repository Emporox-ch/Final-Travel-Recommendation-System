
import express from 'express';

// import { verifyUser } from '../utils/verifyToken.js';
import { createBooking, getAllBooking, getBooking, deleteBooking, updateBooking } from '../controllers/bookingController.js';
import { verifyAdmin } from '../utils/verifyToken.js';


const router = express.Router()

router.post('/',createBooking);
router.get('/:id',getBooking);
router.get('/',getAllBooking);
router.delete("/:id",deleteBooking)
router.put("/:id",updateBooking)

export default router