function book(){
document.querySelector("#contact").scrollIntoView({behavior:"smooth"});
}
function submitForm(e){
e.preventDefault();
alert("Thanks! Your service request has been received.");
}
