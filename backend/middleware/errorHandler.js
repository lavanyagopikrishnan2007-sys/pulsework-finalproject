
const errorHandler = (err,req,res,next) => {
    console.log(err.message);
    const statusCode=err.message|| 500;
    res.status(statusCode).json({
        "message": err.message || "Internal Server error",
        "Success":"false"
    })
}

export default errorHandler;
// const errorHandler = (err, req, res, next) => {

//     console.error("Error:", err.message);

//     const statusCode = res.statusCode >= 400
//         ? res.statusCode
//         : 500;

//     res.status(statusCode).json({
//         success: false,
//         message: err.message || "Internal Server Error",
//         stack: process.env.NODE_ENV === "development"
//             ? err.stack
//             : undefined
//     });
// };

// export default errorHandler;