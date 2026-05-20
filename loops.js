//loop is used to repeat a block of code multiple times until the condition is matched
//for loop
/*for(initialization;condition;updation(increment/decrement))
{
    //code to be executed
}*/
/*
for(let i=1;i<=10;i++){
    console.log(i) //0 1 2 3 4 5 6 7 8 9 10
}
//while 
let k=0;
while(k<=5){
    console.log(k)//0 1 2 3 4 5
    k++; //if u dont give an increment/decrement,answer will be an infinite loop
}
//do while - same as while,but there is a block which will be executed atleast once(do will be executed first)
/*do{
//code
}
while (condition);*/
/*
let i=1;
do{
    console.log(i)
    i++
}while(i<=5) //1 2 3 4 5
*/
/*
//runs atleast once even if the condition is false
let j=6;
do{
    console.log(j) //6
    j++ //7
} while(j<=5)
*/
    //for...of loop (used for arrays)
    //for...in loop (used for object)
    //jumping loop
    //break - conditions after break are not checked
    //continue - conditions after and before the break are executed
/*
    for(let l=0;l<=5;l++)
    {
        if(l==3){ //0=3 is false
            break;
        }
        console.log(l) //0 1 2 
    }  */

//continue
for(let m=0;m<=5;m++)
{
    if(m==3){
        continue;
    }
    console.log(m) //0 1 2 4 5
}    