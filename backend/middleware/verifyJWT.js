import jwt from "jsonwebtoken";
import {ApiError} from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {User} from "../user.model.js";

export const verifyJWT = asyncHandler(async (req, __dirname, next) => {

  try{
    const authorizationHeader = req.header("Authorization");
    const token = req.cookies?.accessToken || authorizationHeader?.replace("Bearer", "").trim();

    if(!token){
      throw new ApiError(401, "UnAutherizeed request")
    }
    
    const decodeToken = jwt.verify(token, process.env.Access_Token_Secret);

    const user = await User.findById(decodeToken?._id).select("-password -refreshToken");

    if(!user){
      throw new ApiError(401, "Invalid access token, user doesn't exist");
    }
    req.user = user;
    next();
  }
  catch(error) {
    throw new ApiError(401, error?.message || "Invalid Access token");
  }
});