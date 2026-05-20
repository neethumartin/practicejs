//switch
/*
switch(expression){
    case value1:
        //code to be executed if expression matches value1
        break;
    case value2:
        //code to be executed if expression matches value2
        break;  
    case value3:
        //code to be executed if expression matches value3
        break;  
    default:
        //code to be executed if the expression does not match any of the cases
}*/

let day=7
switch(day){
   
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")
        break;
    case 4:
        console.log("Thursday")
        break;
    case 5:
        console.log("Friday")
        break;
    case 6:
        console.log("Saturday")
        break;    
    case 7:
        console.log("Sunday")
        break; 
    default:
    console.log("Invalid day")
}
let colour="Green"
switch(colour)
{
case "Red":
    console.log("STOP")
    break;//break -without break,everything will get printed as output
case "Green":
    console.log("Go")
     break;//break - jumping statement,if value is true,we will come out of the switch
case "Yellow":
    console.log("Wait") 
     break;
default:
    console.log("invalid signal")       
}

