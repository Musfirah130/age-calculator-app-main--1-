let dayinput = document.getElementById("day")
let monthinput = document.getElementById("month")
let yearinput = document.getElementById("year")


let ageyears = document.getElementById("outputyears")
let agemonths = document.getElementById("outputmonths")
let agedays = document.getElementById("outputdays")

let button = document.getElementById("result")
button.addEventListener("click",function(){
    let day = dayinput.value
    let month = monthinput.value
    let year = yearinput.value
    if(!day || !month || !year){
        alert("Sorry cannot work fill all fields")
    }
    let date = new Date()
    let currentdate = date.getDate()
    let currentmonth = date.getMonth()+1
    let currentyear = date.getFullYear()

    let ageday = currentdate - day
    let agemonth = currentmonth - month
    let ageyear = currentyear - year 
    
    if(ageday < 0){
    agemonth--;
    const previousmonthday = new Date(currentyear,currentmonth - 1,0).getDate() 
    ageday += previousmonthday
}
    if(agemonth < 0){
        ageyear--;
        agemonth += 12
    }

    outputyears.textContent = ageyear
    outputmonths.textContent = agemonth
    outputdays.textContent  = ageday

})

