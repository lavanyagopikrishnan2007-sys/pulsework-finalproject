import path from 'path';
import multer from 'multer';
const storage=multer.memoryStorage();
/*const storage = multer.diskStorage({
    destination: '/uploads',
    filename:(req,file,cb)=>{
        
        cb(null,Date.now()+path.extname(file.originalname));
    }
});*/
const fileFilter = (req, file, cb) => {
    const allowed=['.jpeg','.png','.gif','.jpg','.pdf'];
    if(allowed.includes(path.extname(file.originalname))) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type'), false);
    }
};
const upload=multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{fileSize:1024*1024*2} //2MB limit
});

export default upload;