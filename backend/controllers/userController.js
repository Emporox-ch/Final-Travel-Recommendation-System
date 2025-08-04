
import User from '../models/User.js'

//create new User
export const createUser = async (req,res)=>{
    const newUser = new User(req.body)
    try{
        const savedUser = await newUser.save()

        res
        .status(200)
        .json({success:true, message:'Sucessfully created',
        data:savedUser,
        });
    }catch(err){
        res
        .status(500)
        .json({success:false, message:'Failed to Create. Try again' });
    }
}

// update User
 export const updateUser = async (req, res) => {
    const  id = req.params.id
    console.log(id);
    try{
        const updatedUser = await User.findByIdAndUpdate(id,{
            $set: req.body
        },{new:true})

        res
        .status(200)
        .json({success:true, 
        message:'Sucessfully updated',
        data:updatedUser,
        });

    } catch (err){

        console.error("Update Error:", err);  // 👈 ADD THIS
        res.status(500).json({
        success: false,
        message: 'failed to update',
        error: err.message,  
        });
    }
 };
// delete User
 export const deleteUser = async (req, res) => {
    try{
        const  id = req.params.id
        await User.findByIdAndDelete(id);
        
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
// getUser
 export const getSingleUser = async (req, res) => {
    try{
        const  id = req.params.id
        const user = await User.findById(id);
        
            res
            .status(200)
            .json({success:true,
             message:'Sucessfully found',
             data: user,
            
            });

    } catch (err){
        
        res
        .status(404)
        .json({success:false,
        message:"not found",
        });
    }
 };
// getAll User
export const getAllUser = async (req, res) => {

    try {
        const users = await User.find({})
        

        res.status(200).json({
            success: true,

            message: 'Successful',
            data: users,
        });
    } catch (err) {
        res.status(404).json({
            success: false,
            message: 'Not found',
        });
    }
};