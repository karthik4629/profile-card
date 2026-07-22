function showDetails()
{

    var details=document.getElementById("details");

    if(details.style.display==="block")
    {
        details.style.display="none";
    }

    else
    {
        details.style.display="block";

        alert("Welcome P. Karthikeyan!\nStudent details displayed successfully.");
    }

}