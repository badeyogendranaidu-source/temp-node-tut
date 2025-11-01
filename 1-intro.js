//GLOBAL - NO WINDOW !!!
//__DIRNAME - PATH TO CURRENT DIRECTORY
//__FILENAME - FILE NAME
//require - FUNCTION TO USE MODULES (COMMON JS)
//module - INFO ABOUT CURRENT MODULE (FILE)
//process - INFO ABOUT ENV WHERE THE PROGRAM IS BEING EXECUTED

const amount =9

if(amount <10){
    console.log('small number');
} else {
    console.log('large number');

}

console.log(`hey it's my first node app!!!`);

console.log(__dirname);
setInterval(()=>{
    console.log('hello world');
},10)
