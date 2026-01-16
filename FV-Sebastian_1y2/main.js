const inputName = document.getElementById("input-name")
const inputActivity = document.getElementById("input-activity")
const inputCoworker = document.getElementById("input-coworker")
const btnSubmit = document.getElementById("btn-submit")
const errorName = document.getElementById("error-name")

btnSubmit.addEventListener("click", (e) => {
    if(inputName.value === "" || inputCoworker.value === "" || inputActivity.value === "..."){
        errorName.classList.add("error-show")
        errorName.classList.remove("errorName")
    } else {
        e.preventDefault()
        window.location.href = "../FV-Sebastian-2/index.html"
    }
})

