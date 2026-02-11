import axios from "axios"
import type { Candidate } from "../types/types"

const API_URL = "https://698ca11221a248a273622a0e.mockapi.io/candidates"

const getCandidate = async()=>{
    const response = await axios.get<Candidate[]>(API_URL)
    return response?.data
}

const createCandidate = async(data:Candidate)=>{
    const response = await axios.post(API_URL,data)
    return response?.data
}

const updateCandidate = async (id:string,data:Candidate)=>{
    const response = await axios.put(`${API_URL}/${id}`,data)
    return response?.data
}
const deleteCandidate = async(id:string)=>{
    const response = await axios.delete(`${API_URL}/${id}`)
    return response?.data
}

export{getCandidate,createCandidate,updateCandidate,deleteCandidate}