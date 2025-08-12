import axios from 'axios'

const api = axios.create({
    baseURL :"https://opentdb.com"
})

export const getdetail =()=>{
    return api.get(`/api.php?amount=10&difficulty=medium&type=multiple`)
}

//https://opentdb.com/api.php?amount=10&difficulty=medium&type=multiple