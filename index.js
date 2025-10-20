// const middleWay = [1,6,3]
// const meddleWay = [4,8,6]
// console.log(`${middleWay[1]} ${meddleWay[1]}`)


// const makeEnds = [1,5,4,8]
// const makeEnds2 = [1,5,4,8]
// console.log(`${makeEnds[0]} ${makeEnds2[makeEnds.length - 1]}`)


// const double23 = [3,3]
// function double(){
//     if(double23[0] === 2 && double23[double23.length-1] === 2 || double23[0] === 3 && double23[double23.length-1] === 3){
//         return true;
//     }else {
//         return false;
//     }
// }
// console.log(double())

// let plusTwo = [1,2]
// let plusThree = [3,4]
// console.log(plusTwo+plusThree)

// let swapEnds = [1,2,3,4]
// console.log(swapEnds.reverse())

// let max = [1,20,3,4]
// function maxFunction(){
//     if (max[0] > max[1] && max[0]>max[2] && max[0] > max[3]){
//         return max[0]
//     }else if(max[0] < max[1] && max[1]>max[2] && max[1] > max[3]){
//         return max[1]
//     }else if(max[2] > max[0] && max[2]>max[1]&& max[2]<max[3]){
//         return max[2]
//     }else {
//         return max[3]
//     }
// }
// console.log(maxFunction())


// let front11 = [1,5,5]
// let front12 = [8,55,8]
// console.log(front11[0], front12[0])

// let has23 = [8,3]
// if (has23[0] === 2 || has23[0] === 3 ||has23[1] === 2 || has23[1] === 3 ) {
//     console.log(true)
// }else{
//     console.log(false)
// }
//
// const scores100 = [100,100,100,500]
// function score() {
//     if (scores100[0] === 100 && scores100[1] === 100) {
//         return true;
//     }else if(scores100[1] === 100 && scores100[2] === 100) {
//         return true;
//     }else if(scores100[2] === 100 && scores100[3] === 100){
//         return true;
//     }else{
//         return false;
//     }
// }
//
// console.log(score())


// function inOrder(a,b,c){
//     if (a<b && b < c){
//         return true;
//     }else{
//         return false;
//     }
// }
//
// console.log(inOrder(10,13,12))

// function inOrder(a,b,c,equal0k){
//     if (a<b && b < c){
//         return true;
//     }else if(a === b && equal0k === true){
//         return true;
//     }else if(a === b && equal0k === false){
//         return false;
//     }else if(a === b && b === c && equal0k === true){
//         return true;
//     }else if(a === b && b === c && equal0k === false){
//         return false;
//     }
// }
//
// console.log(inOrder(10,12,13 ,false))

//new dom homework

// function posNeg(a, b, c) {
//     if (a > 0 && b > 0 && c > 0) {
//         return true;
//     } else if (a < 0 && b < 0 && c > 0) {
//         return true;
//     } else if (a < 0 && b > 0 && c < 0) {
//         return true;
//     } else if (a > 0 && b < 0 && c < 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
//
// console.log(posNeg(1, -1, 1));

// function monkeyTrouble(a,b){
//     if (a===true && b===true || b===false && a===false){
//         return true
//     }else{
//         return false
//     }
// }
//
// console.log(monkeyTrouble(true,true))

// function sumDouble(a,b){
//     if (a === b){
//         return (a + b) * 2;
//     }else{
//         return a + b;
//     }
// }
//
// console.log(sumDouble(2,2));

// function maces10(a, b) {
//     if (a === 10 || b === 10 || b + a === 10) {
//         return true;
//     }else{
//         return false;
//     }
// }
//
// console.log(maces10(10,9));


// function icyHot(a, b) {
//     if (a < 0 && b > 100 || b < 0 && a > 100) {
//         return true;
//     }else{
//         return false;
//     }
// }
//
// console.log(icyHot(-5151,111));

// function in1020(a, b) {
//     if (a > 10 && a < 20 || b > 10 && b < 20) {
//         return true;
//     }else{
//         return false;
//     }
// }
//
// console.log(in1020(12,50))


// function HasTeen(a, b, c) {
//     if (a >= 13 && a <= 19 || b >= 13 && b <= 19 || c >= 13 && c <= 19) {
//         return true;
//     } else {
//         return false;
//     }
// }
//
// console.log(HasTeen(144, 155, 45));

// function LoneTeen(a, b) {
//     if (a >= 13 && a <= 19) {
//         return true;
//     } else if (a >= 13 && a <= 19 && b >= 13 && b <= 19) {
//         return false;
//     } else {
//         return false;
//     }
// }
//
// console.log(LoneTeen(14, 15));

// function in3050(a,b){
//     if (a < 30 && a > 50 || b < 30 && b > 50){
//         return true;
//     }else{
//         return false;
//     }
// }
//
// console.log(in3050(31,60));