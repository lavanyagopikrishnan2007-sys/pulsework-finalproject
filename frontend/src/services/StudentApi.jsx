import axios from "axios";
const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

//get all students
export const getStudents = async () => {
const response = await axios.get(API_URL);
return response.data;
};
//post student
export const addStudent = async (student) => {
    const response = await axios.post(API_URL, student,{withCredentials:true});
    return response.data;
};

//update student
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student,{withCredentials:true});
    return response.data;
};

//delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

// register student
export const registerStudent = async (student) => {
    const response = await axios.post(`${API_URL}/register`,student,{withCredentials:true});
    return response.data;
};

// login student
export const loginStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/login`,
        student,{
            withCredentials:true
        }

    );
    return response.data;
};
//get student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, { withCredentials: true });
    return response.data;
}

//Logout
// export const logoutStudent =asycn() =>{
//     const response =await axios.post(`${API_URL}/logout,{}`)
