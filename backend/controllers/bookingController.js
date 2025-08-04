import Booking from "../models/Booking.js";


//create new booking
export const createBooking = async(req,res)=>{
    const newBooking = new Booking(req.body)
    try {
        const savedBooking = await newBooking.save()
        res.status(200).json({success:true,
        message:'Your Tour is Booked',
        data:savedBooking})
    } catch (err) {
        const savedBooking = await newBooking.save()
        res.status(500).json({success:false,
        message:'internal server error'})
    }
}
//get single booking
// GET /api/v1/booking/user/:id
export const getBooking = async (req, res) => {
  const userId = req.params.id;

  try {
    const bookings = await Booking.find({ userId });
    
    if (!bookings || bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No bookings found for this user",
      });
    }

    res.status(200).json({
      success: true,
      message: "Successful",
      data: bookings,
    });
  } catch (err) {
    console.error("Error fetching user bookings:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
//get all booking
export const getAllBooking = async(req,res)=>{


    try {
        const books =await Booking.find({})
        res.status(200).json({success:true,
            message:'Sucessful',
            data:books})
    } catch (err) {
        res.status(500).json({success:false,
            message:'internal server error'})
    }
}


// DELETE /api/v1/booking/:id
export const deleteBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    const deletedBooking = await Booking.findByIdAndDelete(bookingId);

    if (!deletedBooking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully",
      data: deletedBooking,
    });
  } catch (err) {
    console.error("Delete Booking Error:", err);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Update a booking by ID
export const updateBooking = async (req, res) => {
  const bookingId = req.params.id;
  const updatedData = req.body;

  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      bookingId,
      { $set: updatedData },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      data: updatedBooking,
    });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ success: false, message: "Failed to update booking" });
  }
};