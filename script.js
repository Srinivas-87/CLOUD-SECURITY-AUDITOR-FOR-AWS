function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username=="admin" && password=="admin123"){

        alert("Login Successful");

        window.location.href="dashboard.html";

    }
    else{

        alert("Invalid Username or Password");

    }

}
function searchTable(){

    let input = document.getElementById("searchInput").value.toUpperCase();

    let table = document.getElementById("findingsTable");

    let tr = table.getElementsByTagName("tr");

    for(let i=1;i<tr.length;i++){

        let td = tr[i].getElementsByTagName("td")[0];

        if(td){

            let txt = td.textContent || td.innerText;

            if(txt.toUpperCase().indexOf(input)>-1){

                tr[i].style.display="";

            }

            else{

                tr[i].style.display="none";

            }

        }

    }

}
function saveSettings(){

let account=document.getElementById("account").value;

let region=document.getElementById("region").value;

let notify=document.getElementById("notify").value;

localStorage.setItem("account",account);

localStorage.setItem("region",region);

localStorage.setItem("notify",notify);

alert("Settings Saved Successfully");

}