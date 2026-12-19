function addTask() {
//sb se pehle input se value li

let task = document.getElementById("taskinput").value;

//createElemenet phir li creat kiya
let listItem = document.createElement("li");   
//  [lisitem me jo bh element creat hua wo h "li" uske andar uska innertext]

//task me jo bh value ai use element me break kraya take screen pr show ho task
listItem.innerText = task;
//list me add krna/ya we can say li ko ul me add krna

//appendChild append means iske andar dalo.
let list = document.getElementById("tasklist");

list.appendChild(listItem);

//creating element :button
let delButton = document.createElement("button");
delButton.innerText = "Delete";
delButton.onclick = function(){
    listItem.remove();
}
listItem.appendChild(delButton);
}
