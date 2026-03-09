import axios from 'axios';

const instance =axios.create({
    baseURL: "https://api.themoviedb.org/3/",
    hearders:{
        accept:"application/json",
        Authorization:
        "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2MmFmYTE5YTNjNzUwODU0NGQ2YTI2MTQ5ODE0ZDA0OCIsIm5iZiI6MTczNzYyMjIzMy41MjE5OTk4LCJzdWIiOiI2NzkyMDJkOTMxNmRjYzAzMzc0NmZlYTIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.owgIl37ojJJmtYyW-2nv8SgNzCsCJXUWdrgH1kVKJys"

    }
})
export default instance;