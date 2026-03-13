function downloadCSV(data){

const rows = data.map(r=>Object.values(r.answers))

let csv = rows.map(r=>r.join(",")).join("\n")

const blob = new Blob([csv],{type:"text/csv"})

const link = document.createElement("a")

link.href = URL.createObjectURL(blob)
link.download = "responses.csv"

link.click()

}

export default downloadCSV