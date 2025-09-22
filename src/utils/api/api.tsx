import axios from "axios";

const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"

})

export const fetchPosts =async (page:any)=> {
    let spage = page? page :0
    return  api.get(`/posts?_start=${spage}&_limit=6`)
}

export const fetchSingle = async(id:any)=> {
    let res:any = await api.get(`/posts/${id}`)
    return res.data
}