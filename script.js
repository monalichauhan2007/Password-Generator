const passwordBox = document.getElementById("password");
const length = 12;

const first = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const second = "abcdefghijklmnopqrstuvwxyz";
const Numbers = "0123456789";
const Symbol = "@#$%^&*()_+|{}[]<>/-=";

const allChars = first + second + Numbers + Symbol;

function createPassword(){
    let password = "";
    password += first[Math.floor(Math.random()* first.length)];
    password += second[Math.floor(Math.random()* second.length)];
    password += Numbers[Math.floor(Math.random()* Numbers.length)];
    password += Symbol[Math.floor(Math.random()* Symbol.length)];

    while(length > password.length){
        password += allChars[Math.floor(Math.random()* allChars.length)];
    };
    passwordBox.value = password;
};

function copyPassword(){
    passwordBox.select();
    document.execCommand("copy");
};