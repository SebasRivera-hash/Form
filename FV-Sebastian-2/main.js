document.addEventListener("DOMContentLoaded", () => {
    const dateValue = document.getElementById("date-value")
    const inputDate = document.getElementById("input-date")

    inputDate.addEventListener("blur", () => {
        const valoresRellenados = inputDate.value.trim()
            if(valoresRellenados !== ""){
                dateValue.innerHTML = valoresRellenados
            }
    })
})
    


