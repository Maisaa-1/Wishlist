let wishes = JSON.parse(localStorage.getItem("wishList")) || []
let wishForm = document.getElementById("wishForm")
wishForm.addEventListener("submit", function (event) {
    event.preventDefault()
    const wishInput = document.getElementById("wishInput")
    wishes.push(wishInput.value)
    console.log(wishes)
    localStorage.setItem("WishList", JSON.stringify(wishes))
    displayData()
})

let index

function displayData() {
    let tasksContainer = document.getElementById("task")
    tasks = tasksContainer.innerHTML = "" //VERY IMPORTANT
    wishes.forEach((item,) => {
        const div= document.createElement("div")
        div.classList.add("task")
        div.innerHTML=`<span>${item}</span><button class="delete" onclick="deleteWish('${index}')" >delete</button>`
        tasksContainer.appendChild(div)

    })
}
displayData()

function deleteWish(index){

}