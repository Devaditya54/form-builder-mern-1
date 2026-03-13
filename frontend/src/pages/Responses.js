import {useEffect,useState} from "react"
import axios from "axios"
import {useParams} from "react-router-dom"
import downloadCSV from "../utils/csvDownload"

function Responses(){

const {id} = useParams()
const [responses,setResponses] = useState([])

useEffect(()=>{

axios.get("/api/responses/"+id)
.then(res=>setResponses(res.data))
.catch(err=>{
console.error("Error loading responses:",err)
alert("Network error while loading responses. Is the backend running on port 5000?")
})

},[])

return(

<div>

<h2>Responses</h2>

<button onClick={()=>downloadCSV(responses)}>
Download CSV
</button>

<pre>

{JSON.stringify(responses,null,2)}

</pre>

</div>

)

}

export default Responses
