"use strict"
// let szamok = [];
// let tomb1 = [];
// let tomb2 = [];
// for (let i = 0; i < 100; i++) {
//     szamok.push(Math.floor(Math.random() * 1001 + 1000));
// }
// console.log(szamok);
// for (const element of szamok) {
//     if (element % 2 == 0) {
//         tomb1.push(Math.sqrt(element));
//     }
// }
// console.log(tomb1);
// for (const element of szamok) {
//     if (element % 7 == 0) {
//         tomb2.push(element);
//     }
// }
// console.log(tomb2.reverse());


// tomb1.push(szamok.filter(szam => szam % 2 == 0))
// console.log(tomb1);
// tomb2.push(szamok.filter(x => x % 7 == 0))
// console.log(tomb2.reverse())
let text = prompt("Írj egy mondatot!");
let container = [];
const words = [];
container.push(text.split(" "));
for (const x of container) {
    words.push(x);
    
}

for (const x of words) {
    console.log(words.sort(x => x.length).toReversed());
}

