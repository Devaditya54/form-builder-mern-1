import {useState} from "react"
import axios from "axios"
import FieldEditor from "../components/FieldEditor"

function FormBuilder(){

const [title,setTitle] = useState("")
const [fields,setFields] = useState([])

const addField = ()=>{

setFields([...fields,{label:"",type:"text",options:[]}])

}

const updateField = (index,key,value)=>{

const newFields = [...fields]
newFields[index][key] = value

setFields(newFields)

}

const saveForm = async()=>{
try{
await axios.post("/api/forms",{
title,
fields
})

alert("Form saved")
}catch(error){
console.error("Error saving form:",error)
alert("Network error while saving form. Is the backend running on port 5000?")
}

}

return(

<div>

<h2>Create Form</h2>

<input
placeholder="Form Title"
onChange={(e)=>setTitle(e.target.value)}
/>

<button onClick={addField}>Add Field</button>

{fields.map((field,index)=>(

<FieldEditor
key={index}
field={field}
index={index}
updateField={updateField}
/>

))}

<button onClick={saveForm}>Save Form</button>

</div>

)

}

export default FormBuilder
