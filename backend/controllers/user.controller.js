import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/ApiError";
import {ApiResponce} from "../utils/ApiResponce";
import {User} from "../models/user.model.js";

const generateAccessAndRefreshToken = async(userId) => {
  try{
   const user = await User.findById(userId);

   const accessToken = user.generateAccessToken();
   const refreshToken = user.generateRefreshToken();
   user.refreshToken = refreshToken;
   await user.save({ validateBeforeSave : false});

   return {accessToken, refreshToken};
  }
  catch(err){
   throw new ApiError(500, err);
  }
}

// 1. Resgister/ Signup the User
const registerUser = asyncHandler( async(req, res) => {

  const {username, email, password } = req.body; // object destructuring

  // if in case hacker/bot bypass frontend validation and send direct request, we also apply data validation here
  //  in future for strict validation use - zod 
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

//2. loginUser
const loginUser = asyncHandler(async(req, res) => {
    const { userNameOrEmail , password } = req.body;

    if(!userNameOrEmail || !password){
      throw new ApiError(400, "All field are required");
    }

    const isEmail = userNameOrEmail.includes('@');
    const query = isEmail 
    ? { email: userNameOrEmail.toLowerCase() } 
    : { username: userNameOrEmail.toLowerCase() };
 
    const user = await User.findOne(query);

    if(!user){
        throw new ApiError(404, "User doesn't exist");
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new ApiError(401, "User credential is invalid");
    }

    // generate it every login
    const {accessToken, refreshToken} = await 
    generateAccessAndRefreshToken(user._id);

    const loggedInUser = await User.findById(user._id).
    select("-password -refreshToken");
    // it ensured that password and refreshToken wouldn't send with ApiResponce.

    const options = {    
        httpOnly: true,
        secure: true
    }

   return res
    .status(200)
    .cookie("accessToken", accessToken, options) // this tell to broswer to store accessToken in cookies and it is httpOnly so user can't access it from frontend.
    .cookie("refreshToken", refreshToken, options)
    .json(
        new ApiResponce(
            200, 
            {
                user: loggedInUser, accessToken, refreshToken // send token here also, if in case user want to save it on localStorage
            },
            "User logged In Successfully"
        )
    ) 
})

//3. logoutUser
  const logoutUser = asyncHandler( async (req, res) => {
     /*
     1. before calling it route called verifyJWT middleware because request doesn't have 
        id/email/username of user to logout it so this middleware add req.user.
     2. now we will set refreshToken undefine.
     */
 
      await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset : {
                refreshToken : 1 // it will remove refreshToken from user object in mongoDB
            }
        },
        {
            new : true //: Tells Mongoose to return the updated document (without the refreshToken) instead of 
                      //   the original document before the update.
        }
      )
      const options = {
        httpOnly : true,
         secure : true // tells to broswer that cookies should be sent only over https and http://localhost for testing purpose.
      }

      return res.status(200)
      .clearCookie("accessToken", options) // it will remove accessToken from broswer cookies 
      .clearCookie("refreshToken", options)
      .json(new ApiResponce(200, {}, "User logged Out"))
  })

export {
  registerUser,
  loginUser,
  logoutUser,

}
{/*
1. Token Working: Using cookies we store access token and refresh token in browser, we generate AccessToken &
                  Refresh Token on every Login. Whenever we hits different API endpoint then request comes with
                  AcessToken to verifyJWT middleware. If token find invalid then it's send error (401), now from
                  frontend we call refreshAccessToken API using Axois which is defined in user Controller, this
                  generate AccessToken if Refresh Token vaild. if refresh Token is invalid then user need to 
                  login again.
*/}