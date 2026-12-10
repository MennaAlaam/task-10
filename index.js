let randomNum =Math.floor(Math.random()*100)+1;
let guess=Number(prompt("guess the number from 1 to 100"));
let attempts=1;
while(guess !==randomNum){
    if(guess>randomNum){
        guess= Number(prompt("too high!"));    
    }
    else{
        guess=Number(prompt("too low"));
    }
    attempts++;
}
alert("congratulations!"+attempts+"attempts");
