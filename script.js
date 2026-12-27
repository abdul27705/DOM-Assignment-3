
// Task 1: Get Attribute Value

let image = document.getElementById("myImage");

let imageSource = image.getAttribute("src");

console.log("Image Source:", imageSource);


// Task 2: Change Image Source

let changeImageBtn = document.getElementById("changeImageBtn");

changeImageBtn.onclick = function() {

    image.setAttribute(
        "src",
        "https://picsum.photos/id/1015/300/200"
    );

};


// Task 3: Set Attribute to Input Field

let nameInput = document.getElementById("nameInput");

nameInput.setAttribute("placeholder", "Enter your name");


// Task 4: Remove Disabled Attribute

let disabledInput = document.getElementById("disabledInput");

let enableBtn = document.getElementById("enableBtn");

enableBtn.onclick = function() {

    disabledInput.removeAttribute("disabled");

};


// Task 5: Check if Attribute Exists

let paragraph = document.getElementById("myParagraph");

let hasClass = paragraph.hasAttribute("class");

console.log("Has Class Attribute:", hasClass);


// Task 6: Change Link Destination

let myLink = document.getElementById("myLink");

let changeLinkBtn = document.getElementById("changeLinkBtn");

changeLinkBtn.onclick = function() {

    myLink.setAttribute("href", "https://www.youtube.com");

    myLink.innerText = "Visit YouTube";

};
