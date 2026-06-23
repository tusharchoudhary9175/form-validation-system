function valication(){
     
    document.getElementById("fnameerror").innerHTML="";
    document.getElementById("lnameerror").innerHTML="";
    document.getElementById("emailerror").innerHTML="";
    document.getElementById("passworderror").innerHTML="";
    document.getElementById("gendererror").innerHTML="";
    document.getElementById("skillerror").innerHTML="";
    document.getElementById("cityerror").innerHTML="";
    



    var fname = document.getElementById("fname").value;
    var lname = document.getElementById("lname").value;
    var gmail = document.getElementById("gmail").value;
    var pass = document.getElementById("password").value;
    var gender=document.querySelector('input[name="male"]:checked');
    var skills=document.querySelectorAll('input[name="skill"]:checked');
    var city=document.getElementById("city").value;
    if(fname==""){
        document.getElementById("fnameerror").innerHTML="first name cannot we blank";
        return false;
    }
    if(lname==""){
        document.getElementById("lnameerror").innerHTML="last name cannot we blank";
        return false;
    }
    if(gmail==""){
        document.getElementById("emailerror").innerHTML="gmail cannot we blank";
        return false;
    }
    if(pass==""){
        document.getElementById("passworderror").innerHTML="password cannot we blank";
        return false;
    }
    if(!gender){
        document.getElementById("gendererror").innerHTML="gender cannot we blank";
        return false;
    }
    if(skills.length==0){
        document.getElementById("skillerror").innerHTML="select minimum 1 skill";
        return false;
    }
    if(city==""){
        document.getElementById("cityerror").innerHTML="city cannot we blank";
        return false;
    }
    return true;
}