import {useEffect,useState} from "react"
import axios from "axios"
import {useParams} from "react-router-dom"
import FormRenderer from "../components/FormRenderer"

function FillForm(){

const {id} = useParams()

const [form,setForm] = useState(null)
const [answers,setAnswers] = useState({})

useEffect(()=>{

axios.get("/api/forms/"+id)
.then(res=>setForm(res.data))
.catch(err=>{
console.error("Error loading form:",err)
alert("Network error while loading form. Is the backend running on port 5000?")
})

},[])

const submitForm = async()=>{

try{
await axios.post("/api/responses",{

formId:id,
answers

})

alert("Response submitted")
}catch(error){
console.error("Error submitting response:",error)
alert("Network error while submitting response. Is the backend running on port 5000?")
}

}

if(!form) return <div>Loading...</div>

return(

<div>

<h2>{form.title}</h2>

<FormRenderer
form={form}
answers={answers}
setAnswers={setAnswers}
/>

<button onClick={submitForm}>Submit</button>

</div>

)

}

export default FillForm
