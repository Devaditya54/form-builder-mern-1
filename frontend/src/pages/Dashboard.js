import {Link} from "react-router-dom"

function Dashboard(){

return(

<div>

<h1>Form Builder Dashboard</h1>

<Link to="/builder">
<button>Create New Form</button>
</Link>

</div>

)

}

export default Dashboard