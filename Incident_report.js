function found() {
    let loc = document.getElementById("location").value;
    let toi = document.getElementById("incident"). value;
    let em = document.getElementById("email").value;
     let risk = document.querySelector('input[name="risk"]:checked').value;
     let massage = "Submission successful.\n" +
                  "Incident: " + toi + "\n" +
                  "Severity: " + risk + "\n" +
                  "Confirmation email sent to: " + em;

    alert(massage);
    return false;
}