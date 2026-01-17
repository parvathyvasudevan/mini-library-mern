import axios from "axios";
const Host = axios.create({
  baseURL:"http://localhost:5000",
})
Host.interceptors.request.use((req)=>{
  const token = localStorage.getItem("token");
  if(token){
    req.headers.Authorization =`Bearer ${token}`
  }
  return req;
})
export default Host;