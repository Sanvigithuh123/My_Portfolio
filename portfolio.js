function sendMail() {
  let values = {
    name:document.getElementById("name").value,
    email:document.getElementById("email").value,
    subject:document.getElementById("subject").value,
    message:document.getElementById("message").value,
  };

  emailjs.send("service_1eeurli","template_m0ln5fj",values).then(function () {
  alert("Your email is sent successfully!");
  document.getElementById("contact-form").reset();
});

}