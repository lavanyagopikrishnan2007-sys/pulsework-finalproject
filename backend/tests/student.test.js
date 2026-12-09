import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";
import { updateStudent } from "../controller/studentController.js";

beforeAll(async () =>{
    await connectTestDB();
});

beforeEach(async () =>{
    await clearTestDB();
})

afterAll(async () =>{
    await closeTestDB();  
})

describe("Student API Testing", ()=>{
    //Test Case 1
    test("GET students",async () =>{

        const response = await request(app)
        .get("/api/students")

        expect(response.statusCode).toBe(200);
    });
    //test Case 2
    test("POST student",async ()=>{
        const newStudent={
            name:"abi",
            email:"abi@gmail.com",
            department :"CSE",
            age:20,
            password:"abi",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response= await request(app).post("/api/students").send(newStudent);
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");
    })

    //test case 3 - update
    test("put student",async ()=>{
        const newStudent={
            name:"abi",
            email:"abi@gmail.com",
            department :"CSE",
            age:20,
            password:"abi",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };

        const response= await request(app).post("/api/students").send(newStudent);
        let studentId=response.body.student._id;
        const updatedStudent={
            name:"abisri",
            email:"abisri@gmail.com",
            department :"CSE",
            age:21,
            password:"abisri",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"

        }
        //update student
        const respons=await request(app).put(`/api/students/${studentId}`).send(updatedStudent)
        
        expect(respons.statusCode).toBe(200);
        
    })

    //test case - 4(delete student)
    test("DELETE student",async ()=>{
        const newStudent ={
            name: "abisri",
            email:"abisri@gmail.com",
            department:"CSE",
            age:21,
            password:"abisri",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response = await request(app)
        .post("/api/students/")
        .send(newStudent)

        let studentId=response.body.student._id;

        

        //Update Student
        const respons=await request(app)
        .delete(`/api/students/${studentId}`)

        expect(respons.statusCode).toBe(200)
        expect(respons.body.message).toBe("Deleted successfully")
        
    })


});

// //Runs before all tests
// beforeAll(async () => {
//     await connectDB();
// })

// //Runs after all tests
// afterAll(async () =>{
//     await mongoose.disconnect();
// })

// describe("Student API Testing",()=>{

//     //Test 1: Public API
//     test("GET /api/student should return success",async()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API routes")
//     });

//     //Test 2:API route for Studentroutes
//     test("GET /api/students should return 401",async()=>{
//         const response = await request(app)
//         .get("/api/students");

//         expect(response.status).toBe(401);
//     })
// });