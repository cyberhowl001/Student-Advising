//   for registration
document.getElementById("registrationForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = {
        NAME: formData.get("NAME"),
        EMAIL: formData.get("EMAIL"),
        PHONE_NUMBER: formData.get("PHONE_NUMBER"),
        MATRIC_NNUMBER: formData.get("MATRIC_NUMBER"),
        DEPARTMENT: formData.get("DEPARTMENT"),
        FACULTY: formData.get("FACULTY"),
        LEVEL: formData.get("LEVEL"),
        PASSWORD: formData.get("PASSWORD")

    };

    try {
        const response = await fetch("/Registration", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body:JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success){
            alert("Registration successful! Redirecting to next page...")
            window.location.href = "login.html";
        } else {
            alert("Error:" + result.message);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred during registration. please try again")
    }
    
});