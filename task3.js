// nested friends js

let myMarks=94;
let friendMarks=14;
if(myMarks>80){
if(friendMarks>80){
    console.log("go for a lunch")
}else if(friendMarks<80 && friendMarks>=60){
    console.log("good luck for next time")
}else if(friendMarks<60 && friendMarks>=40){
    console.log("unseen message your friends")
}else if(friendMarks<40){
    console.log("block your friends")
}
}else if(myMarks<80){
    console.log("go to home and sleep and act sad")
}