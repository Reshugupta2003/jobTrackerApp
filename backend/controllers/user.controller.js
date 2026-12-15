import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/ApiError";
import {ApiResponce} from "../utils/ApiResponce";
import {User} from "../models/user.model.js";

// const generateAccessAndRefreshToken = async(userId) => {

// }

// 1. Resgister/ Signup the User
const registerUser = asyncHandler( async(req, res) => {

  const {username, email, password } = req.body; // object destructuring

  // if in case hacker/bot bypass frontend validation and send direct request, we also apply data validation here. in future for strict validation use - zod 
  if(
    [username, email, password].some((field) => field ?. trim() === "")
  ){
     throw ApiError(400, "All field are required");
  }

  const existedUser = await User.findOne({
    $or : [{username}, {email}]
  })

  if(existedUser){
    throw new ApiError(409, "User already exists with this username or email");
}

const user = await User.create({
    username: username,
    email: email,
    password: password
})

const createdUser = await User.findById(user._id).select("-password -refreshToken");

return res.status(201).json(
    new ApiResponce(200, createdUser, "User register successfully")
 );
})

