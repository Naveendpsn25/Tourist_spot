let myform = document.getElementById("form1");
myform.addEventListener("submit",(e)=>{
    e.preventDefault();
    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let mail = document.getElementById("mail").value.trim();
    let message = document.getElementById("Text").value.trim();

    if(!name || !phone || !mail || !message){
        alert("Please fill all fields");
        return;
    }

    console.log(name);
    console.log(phone);
    console.log(mail);
    console.log(message);

    if(myform){
        alert("Form submitted");
    }


    myform.reset();
})