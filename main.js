
// // let meva ="Olma"

// // switch (meva) {
// //     case "Nok":
// //         console.log("Bu Nok");
// //         break;
// //      case "Olma":
// //         console.log("bu Olma");
// //         break;
// //       case "Banana":
// //         console.log("Bu Banana");
// //         break; 
// //     default:
// //         console.log("Shu joyda bor mevalarni yozing");
        
// }
    

// let baho = 2

// switch (baho) {
//     case 5:
//         console.log("A'lo");
//         break;
//      case 4:
//         console.log("Qoniqarli");
//         break;
//       case 3:
//         console.log("Qoniqarsiz");
//         break; 
//     default:
//         console.log("bunday baholash tizimi yoq");
        
// }


// let day = 6



// switch (day) {
//   case 1:
//    console.log("Monday");
//     break;
//   case 2:
//       console.log("Tuesday");
//       break;
//   case 3:
//      console.log( "Wednesday");
//     break;
//   case 4:
//      console.log("Thursday");
//      break;
//   case 5:
//      console.log("Friday");
//      break;
//    case 6:
//     console.log("Saturday");
//     break;
//       case 7:
//     console.log( "Sunday");
//    break;
//   default:
//     console.log("bunday hafta kuni yoq");
    
    
// }






// let fasl = "noyabr"

// switch (fasl) {
//     case "no":
//         console.log("qish")
//         break;
// case "may":
//     console.log("yoz")
//     break;
//     case "febral":
//         console.log("bahor")
//        break; 
//        case "avgust":
//         console.log("kuz")
//         break;
// default:
//     console.log("bunday fasl oyi yoq");
    
//     }


// for operatori



// for ( let m = 1; m <=10; m++){
//     console.log(m);
    
// }
// for ( let m = 10; m >=1; m--){
//     console.log(m);
    
// }
// for ( let m = 1; m <=10; m++){
//     if (m === 4){
//         break;
//     }
//    console.log("mehriddin:", m);
    
// }

// for ( let m = 1; m <=10; m++){
//     if (m === 3){
//         continue;
//     }
//    console.log("mehriddin:", m);
    
// }


// for ( let m = 1; m <=7; m++){
// if (  m === 3){
//     continue;
// }
// if ( m === 7){
//     break;
// }
// console.log("mehriddin:",m);

// }


// for ( m = 1 ; m <= 9; m++){
//  if (  m === 2){
//     continue;
//  }
//   if ( m === 4){     
//     continue;
//  }
//   if ( m === 6){     
//     continue;
//  }
//    if ( m === 8){     
//     continue;
//  }
// console.log(m);

// }

// for ( m = 2 ; m <= 10; m+=2){

// console.log(m);

// }
// for ( m = 1 ; m <= 9; m+=2){

// console.log(m);

// }









// for amaliy mashxulot

// for ( m = 1 ; m <= 15; m+=2){

// console.log(m);

// }







// for ( m = 1 ; m <= 10; m++){
//   if ( m % 2 === 1){

//     console.log("m:",m)

//   }


// }
// for ( m = 1 ; m <= 10; m++){
// if ( m % 2 === 0){
//     console.log("m:" , m);
    
// }


// }



// let n  = +prompt("Son kiriting: ")

// for (let i = 1; i <= n; i++){
//     if ( i % 2 === 0)
//         console.log(i);
        
// }



// amaliy mashg'ulot

// for ( m = 1; m <= 10 ;m++ ){
//     console.log( m + ": Hello World" );
    
// }
// for (let m = 1; m <= 10 ;m++ ){
//   console.log(Math.pow(m,2));
  
//     console.log( m**2 );
    
// }





// let n  = +prompt("Son kiriting: ")
// let sum = 0
// for (let m = 1; m <= n ;m++ ){
  
//   console.log(m);
//   sum += m  
// }

// console.log("sum = " + sum);






// TEST
// let password = 2

//  if ( password = 1 ) {
//     console.log("juft son") ;

//  } else if ( password = 2){

// console.log("toq son");


//  }else {
//     console.log("bunday son yoq");
    
//  }

// for ( m = 1 ; m >= 10; m--){

// console.log(m);

// }


// function SalomBer(ism) {
    
//     return "Assalomu Alaykum " + ism + " zor"
// }


// console.log(SalomBer("Mehriddin"));
// console.log(SalomBer("sarvar"));
  



// function SalomBer(ism) {
    
//     return "Assalomu Alaykum " + ism 
// }


// let natija = (SalomBer(prompt("ismingizni kiriting:")));
// alert(natija);


  

// function SalomBer(ism) {
    
//     return "Assalomu Alaykum " + ism 
// }


// let natija = (SalomBer(prompt("ismingizni kiriting:")));
// console.log(natija);








// let ism = "Ali"

// function Mehriddin () {
//     console.log("Salom, " + ism);
    
// }


// Mehriddin ()




// function Mehriddin (ism = "akbar") {

//     console.log("Salom, " + ism);
    
// }


// Mehriddin ("")


 
// let add2 = function ()
// {
// let son1 = +prompt("a ni kiriting:");
// let son2 = +prompt("b ni kiriting:");
// console.log(son1+son2);

  
// }
// add2()



// let add3 = function (a, b){
// console.log( a + b);

// }
// add3(+prompt("a sonni kiriting:"), +prompt("b sonni kiriting:"))





// function num () {
//  for (let m = 1 ; m <= 10; m++){

// console.log(m);
//  }

    
// }

// num ()



// let text = document.getElementById("text")
// let btn = document.getElementById("btn")

// btn.addEventListener("click", () =>{
//     text.innerHTML = "yuborilmoqda..."

//     setTimeout( () => {
//         text.innerHTML = "yuborildi."
//     },2000)
// })




// const kopaytiruv = (a, b)  => {
//     return a * b
// }

// console.log(kopaytiruv(6, 2) );



// const qoshuv = (a, b)  => {
//     return a + b
// }

// console.log(qoshuv(3, 2) );



// const kv = a => a * a 

// console.log(kv(2));



// const kv = (a)  => {
//     return a * a
// }

// console.log(kv(6) );

// const sum = (a, b) => {
//     let yigindi = 0

//     for (let i = a; i <= b; i++) {
//         yigindi += i
//     }
//     return yigindi

// }
// console.log(sum(1, 10));

// let odam = {
//     ism:"mehriddin",
//     familiya:"ollaberganov",
//     yosh:14,
//     manzil:"millar kochasi",
//     otasi:"Kahromon",
//     onasi:"Zmira",
//     maktabi:"12-son",
//     sinfi:"8-sinf",
// }

// console.log(odam);

// console.log(odam.ism, odam.manzil);

// odam.tayollov = "IT"
// console.log(odam);

// delete odam.sinfi


// let oqituvchi = {
//     ism:"Jamshid",
//      familiya:"Hudayberdayev",
//      fani:"matematika",
//      manzil:"millar kochasi",
//    malumot: function(){
//     console.log("ikki yillik tajribasi bor malaka oshirib kelgan hozirda 2ta maktabda dars beradi");
    
//    }
// }
// console.log(oqituvchi);









// let oqituvchilar = {


//    jamshid:{
//     ism:"Jamshid",
//      familiya:"Hudayberdayev",
//      fani:"matematika",
//      manzil:"millar kochasi",
//    malumot: function(){
//     console.log("ikki yillik tajribasi bor malaka oshirib kelgan hozirda 2ta maktabda dars beradi");
//    }
//     },
//       Ali: {
//     ism:"Ali",
//      familiya:"Aliev",
//      fani:"ona tili",
//      manzil:"oltin ot kochasi",
//    malumot: function(){
//     console.log("bir yillik tajribasi bor malaka oshirib kelgan hozirda 1ta maktabda dars beradi");
//        }
// },
//       Bobur: {
//     ism:"Bobur",
//      familiya:"Soliqov",
//      fani:"inglish tili",
//      manzil:"yangi davr kochasi",
//    malumot: function(){
//     console.log("3yillik tajribasi bor   hozirda London maktabda dars beradi inglish tilini mukammal bilad")
//        }
// }


// }


// console.log(oqituvchilar.Ali);




// let maktab = {
//     class_5: {
//      xona: 3,
//         fanlar:{
//         1:"ona tili",
//         2:"biologiya",
//         3:"informatika",
//         4:"adabiyot",
//        }            
//     },
//     class_6: {
//      xona: 5, 
//         fanlar:{
//         1:"adabiyot",
//         2:"biologiya",
//         3:"tarix",
//         4:"fizika",
//        }   
//     },
//     class_7: {
//      xona: 9,
//         fanlar:{
//         1:"fizika",
//         2:"kimyo",
//         3:"algebra",
//         4:"tarix",
//        }   
//     },
//     class_9:{
//       xona: 1,
//        fanlar:{
//         1:"fizika" ,
//         2:"matematika",
//         3:"informatika",
//         4:"ona tili",
//        }
//     }

// }
// console.log(maktab.class_9.fanlar["3"]);



// let arr = [1, 3, 3476, "olma", "nok" ]

// console.log(arr[arr.length -1]);


// let fanlar = ["matematika","ona tili","fizika"]
// for(let i = 0; i<fanlar.length; i++){
//     console.log(fanlar[i]);
    
// }


// let sonlar = [0,1,2,3,4,5,6]
// for(let i = 0; i<sonlar.length; i++){
//     console.log(sonlar[i]);
    
// }





// let sonlar = [0,1,2,3,4,5,6,7]
// for (let i = 0; i < sonlar.length; i++){
//     if ( i % 2 === 0)
//         console.log(sonlar[i]);
        
// }











































































































