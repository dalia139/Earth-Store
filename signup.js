let form = document.getElementById('registerForm');
let nameInput = document.getElementById('name');
let email = document.getElementById('email');
let password = document.getElementById('password');
let confirmPassword = document.getElementById('confirmpassword');
let role = document.getElementById('role');
let btn=document.querySelector('button')

let nameError = document.getElementById('errorname');
let emailError = document.getElementById('erroremail');
let passwordError = document.getElementById('errorpassword');
let confirmPasswordError = document.getElementById('errorconfirmpass');
let roleError = document.getElementById('errorRole');
let successMsg = document.getElementById('successMsg');

let emailPattern=/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,3}$/;


form.addEventListener('submit',function(e){

 e.preventDefault()
 let valid=true;

//  reset error

 nameError.style.display = 'none';
emailError.style.display='none';
passwordError.style.display='none';
confirmPasswordError.style.display='none';
roleError.style.display='none';
successMsg.style.display='none'

//Name validation

if(nameInput.value.trim()===''){
nameError.style.display='block';
 valid=false;

}

  // Email validation
  if (!emailPattern.test(email.value.trim())) {
    emailError.style.display = 'block';
    valid = false;

  }

  //password validation

   if (password.value.trim().length < 6) {
    passwordError.style.display = 'block';
    valid = false;
   }


   //confirmpassword validation

   if (password.value.trim()!==confirmPassword.value.trim()) {
    confirmPasswordError.style.display = 'block';
    valid = false;
   }

   //validtion Role
   if(!role.value){

    roleError.style.display='block'
    valid=false;
   }


///All valid

if(valid){

 let user={

  name:nameInput.value.trim(),
  email:email.value.trim(),
  password:password.value.trim(),
  role:role.value,


 }
 let users=JSON.parse(localStorage.getItem('users'))||[];

 let emailExist=false;
 for(let i=0;i<users.length;i++){
 if(users[i].email===user.email){

  emailExist=true
  break;
 }

 }

 if (emailExist) {
    emailError.innerText = "Email already registered";
    emailError.style.display = 'block';
    return;

 }
 users.push(user)
 localStorage.setItem('users',JSON.stringify(users))

 successMsg.style.display='block';


form.reset();

}



})



