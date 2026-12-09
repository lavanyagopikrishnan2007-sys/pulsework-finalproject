import {rateLimit} from "express-rate-limit";
const aiRateLimiter = rateLimit({
    //time limit:1min
     windowMs:1*60*1000,
     //allow only 5 request
     limit:5,
     //send rate limit information in headers
     standardHeaders:true,
     //Disable old headders
     legacyHeaders:false,
     //Message after reaching limit
     message:{
        success:false,
        message:"Too many AI request.Please try again later."
     }
     
});
export default aiRateLimiter;