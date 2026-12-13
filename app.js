// let datas = [
//   { name: "Muhemin", profession: "Mern Stack Developer" },
//   { name: "Hassan", profession: "Mern Stack Developer" },
// ];

// function getDatas() {
//   let output = "";
//   setTimeout(() => {
//     datas.forEach((data, index) => {
//       output += `<li>${data.name}</li>`;
//     });
//     document.body.innerHTML = output;
//   }, 1000);
// }

// getDatas();

// function createData(newdata,callback) {
//   setTimeout(() => {
//     datas.push(newdata);
//     callback()
//   }, 2000);
// }

// function createData(newData) {
//   return new Promise((resolve, reject) => {
//     let error = false;
//     setTimeout(() => {
//       datas.push(newData);
//       if (!error) {
//         resolve();
//       } else {
//         reject("Something Went Wrong");
//       }
//     }, 3000);
//   });
// }

// createData({ name: "Bilal", profession: "JAVA Developer" }).then(getDatas).catch(err => console.error(err));

// var sum = function (a) {
//   let c = 2;
//   return function (b) {
//     return a + b + c;
//   };
// };

// let store = sum(10);
// console.log(store(5))

// let obj = {
//   name: "Syed Muhemin Ali",
// };

// let printDetails = function (country, city) {
//   console.log(`Hello My name is ${this.name}, I am from ${country} ${city}`);
// };

// printDetails.call(obj,"Pakistan","Karachi")
// printDetails.apply(obj,["Pakistan","Karachi"])

// let printData = printDetails.bind(obj, "Pakistan", "Karachi");
// printData();

// const companies = [
//   {
//     id: 1,
//     companyName: "Google",
//     category: "Product-Based",
//     startDate: "2022-01-10",
//     endDate: "2024-05-30",
//   },
//   {
//     id: 2,
//     companyName: "TCS",
//     category: "Service-Based",
//     startDate: "2021-03-15",
//     endDate: "2023-08-20",
//   },
//   {
//     id: 3,
//     companyName: "Enkelbok",
//     category: "Product-Based",
//     startDate: "2024-02-01",
//     endDate: "2026-05-15", // Abhi tak working
//   },
//   {
//     id: 4,
//     companyName: "Infosys",
//     category: "Service-Based",
//     startDate: "2020-06-01",
//     endDate: "2022-12-31",
//   },
// ];

// let sb = companies.filter((company,index)=>{
//   if(company.category === "Service-Based"){
//     return true
//   }
// })

// console.log(sb)

// let res = companies.map((company,index)=>{
//  return `${company.companyName}`
// })

// console.log(res)

// let res = companies.sort(function(c1,c2){
//   if(c1.startDate > c2.startDate){
//     return 1
//   }else{
//     return -1
//   }
// })

// console.log(res)

// const ages = [25, 18, 32, 45, 21, 16, 29, 38, 22, 27];

// let ress = ages.reduce((acc, curr) => acc + curr, 0);
// console.log(ress)

let obj = {
  name: "Syed Muhemin Ali",
  getName: function () {
    return this.name;
  },
  getRoll: function () {
    return this.roll;
  },
};

// console.log(obj)

// let objData = {
//   city: "Karachi",
//   roll: 121,
//   __proto__ : obj,
// }

// console.log(objData.getName())

// let obj3 = {
//   age: 24,
//   roll: 122,
//   __proto__: objData
// }

// console.log(obj3.getRoll())

// let array = ["Muhemin"]
// Array.prototype.Show = function(){
//   return this
// }

// console.log(array.Show())

// Array.prototype.ConvertIntoObj = function(){
//   let newObj = {};
//   this.forEach((element)=>{
//     newObj[element] = element
//   })

//   return newObj
// }

// console.log(array.ConvertIntoObj())

// function Proto(name,roll){
//   this.name = name,
//   this.roll = roll
// }

// Proto.prototype = obj

// const myProto = new Proto("Bilal",201)

// console.log(myProto.getRoll())

// const users = new Map();

// users.set("name","Muhemin")
// users.set("age",32);
// users.set("isLogin",false);

// users.delete("isLogin");

// console.log(users.get("isLogin"))
// console.log(users.has("isLogin"))

// console.log(users)

// function reverseString(str){
//   let reverse = "";
//  for(let i = str.length -1; i >= 0; i--){
//   reverse = reverse += str[i]
//  }

//  return reverse
// }

// let res = reverseString("hello")
// console.log(res)

// function infinity(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }

// let res = infinity(10)(20)(30);
// console.log(res)

// let div = document.querySelector("div");
// let button = document.querySelector("button");

// div.addEventListener(("click"),()=>{
//   console.log("CLick")
// })

// button.addEventListener(("click"),(event)=>{
//   event.stopPropagation()
//   console.log("Butto click")
// })

// function maxNumber(arr){
//   let max = arr[0];

//   for(let i = 1; i < arr.length; i++){
//     if(arr[i] > max){
//       max = arr[i]
//     }
//   }
//   return max
// }

// let res = maxNumber([10,15,25,45,70]);
// console.log(res)

// function findDuplicateNumber(arr){
//   let duplicate = [];
//   for(let i = 0; i < arr.length; i++){
//     if(arr.indexOf(arr[i]) !== i){
//       duplicate.push(arr[i])
//     }
//   }

//   return [...new Set(duplicate)]
// }

// console.log(findDuplicateNumber([1, 2, 3, 2, 4, 1, 5]));

// infinite function calling here
// function add(a){
//   return function(b){
//     if(b) return add(a + b);
//     return a
//   }
// }
// console.log(add(4)(3)(5)(10)())
// let counter = 0;

// function getData(){
// console.log("Api Called", counter++)
// }

// function Debounce(call, d) {
//   let timer;
//   return function (...args) {
//     if (timer) clearTimeout(timer);
//     setTimeout(() => {
//       call()
//     }, d);
//   };
// }

// const BetterFunction = Debounce(getData,1000)

// const throlling = (call,d) =>{
//   return function (...args){
//     document.getElementById("btn").disabled = true
//     setTimeout(() => {
//       call()
//     }, d);
//   }
// }

// const betterButtonFunction = throlling(() => {
//   document.getElementById("btn").disabled = false;
//   console.log("User Clicked!");
// }, 5000);

// 1 Reverse a string Done
// 2 Find duplicate elements
// 3 Remove duplicates from an array Done
// 4 Find maximum number
// 5 Count character frequency
// 6 Flatten a nested array
// 7 Implement debounce aur throttle

// function ReverseString(str){
//  let reverse = "";
//  for(let i = str.length -1; i >= 0; i--){
//   reverse = reverse += str[i]
//  }

//  return reverse
// }

// console.log(ReverseString("hello"))

// function DuplicateArray(array){
//  let duplicate = [];

//  for(let i = 0; i < array.length; i++){
//   if(array.indexOf(array[i]) !== i){
//     duplicate.push(array[i])
//   }
//  }

//  return [...new Set(duplicate)]
// }

// console.log(DuplicateArray([10,20,10,20,30,40]))

// function MaxNumberFind(array){
//   let max = array[0];

//   for(let i = 1; i < array.length; i++){
//     if(array[i] > max){
//       max = array[i]
//     }
//   }

//   return max
// }

// console.log(MaxNumberFind([10,30,40,55]))

const users = [
  {
    id: 1,
    name: "Ali",
    age: 25,
    city: "Karachi",
  },
  {
    id: 2,
    name: "Ahmed",
    age: 22,
    city: "Lahore",
  },
  {
    id: 3,
    name: "Sara",
    age: 24,
    city: "Islamabad",
  },
];

// const isNameExit = (name,users) =>{
//   let nameExit = false;
//   for(let i = 0; i < users.length; i++){
//     if(name === users[i].name){
//       nameExit = true
//     }
//   }

//   return nameExit
// }

// let res = isNameExit("Ali",users)
// console.log(res)

// const isNameExit = (name,users) =>{
//  const user = users.find((user) => user.name === name);
//  return Boolean(user)
// }

// console.log(isNameExit("Ali",users))

// const isNameExit = (name,users) =>{
//   const index = users.findIndex(user => user.name === name);
//   return index >= 0
// }

// console.log(isNameExit("Ali",users))

// const isNameExit = (name,usres) =>{
//   const user = usres.some(user => user.name === name);
//   return user
// }

// console.log(isNameExit("Ali",users))

// const arr = [1,2];

// const append = (arr,ele) =>{
//   return [...arr,ele]
// }

// console.log(append(arr,3))
// console.log(arr)

// function UniqueArray(arr){
//   let unique = []
//   arr.forEach(element => {
//     if(!unique.includes(element))[
//       unique.push(element)
//     ]
//   });

//   return unique
// }
// const data = [10,20,10,20,30,40]
// let res1 = UniqueArray(data);
// console.log(res1)
// console.log(data)

// function UniqueArray(arr){
//   return [...new Set(arr)]
// }

// console.log(UniqueArray([10,20,10,20,30,40]))

// reduce Unique array
// function UniqueArray(array){
//    return array.reduce((acc,ele)=>{
//    return acc.includes(ele) ? acc : [...acc,ele]
//    },[])
// }

// console.log(UniqueArray([10,20,10,20,30,40]))

// function MergeArray(arr1,arr2){
//  return [...arr1,...arr2]
// }

// let arr1 = [10,40];
// let arr2 = [10,30,20];

// let res = MergeArray(arr1,arr2);
// console.log(res)
// console.log(arr1)
// console.log(arr2)

// const array1 = ["apple", "mango", "banana"];

// const data = (Array.prototype.getArray = function (array) {
//   return array.sort((a, b) => (a > b ? 1 : -1));
// });

// Array.prototype.ConvertIntoObj = function () {
//   let newobj = {};
//   this.forEach((element) => {
//     newobj[element] = element
//   });

//   return newobj;
// };

// console.log(data(array1))
// console.log(array1.ConvertIntoObj())

// const dataarray = ["apple","mango","banana","graphes"];

// console.log(dataarray.shift("banana"))
// console.log(dataarray)

// let objs = {
//   name: "Syed muhemin Ali"
// }

// function PrintDetails(country,city){
//   console.log(`My name is ${this.name}, I am From ${country} ${city}`)
// }

// const lg = PrintDetails.bind(objs,"Pakistan","Karachi");
// lg()

// function DuplicateArray(array){
//   let duplicate = [];

//   for(let i = 0; i < array.length; i++){
//     if(array.indexOf(array[i]) !== i){
//       duplicate.push(array[i])
//     }
//   }

//   return [...new Set(duplicate)]
// }

// console.log(DuplicateArray([10,20,10,30,20]))

// function Max(num){
//   let max = num[0];
//   for(let i = 1; i < num.length; i++ ){
//     if(num[i] > max){
//        max = num[i]
//     }
//   }
//   return max
// }

// console.log(Max([10,20,30,60]))

// function DuplicateArray(array){
//   let duplicate = [];

//   for(let i = 0; i < array.length; i++){
//     if(array.indexOf(array[i]) !== i){
//       duplicate.push(array[i])
//     }
//   }

//   return [...new Set(duplicate)]
// }

const datas = [
  { name: "Syed Muhemin Ali", professional: "Full Stack Developer" },
  { name: "Farhan", professional: "Mern Stack Developer" },
];

// function getDatas() {
//   let output = "";
//   setTimeout(() => {
//     datas.forEach((data, index) => {
//       output += `<li>${data.name} - ${data.professional}</li>`;
//     });
//     document.body.innerHTML = output;
//   }, 1000);
// }

// getDatas();

// function CreateData(newdata,callback){
//   setTimeout(() => {
//     datas.push(newdata)
//     callback()
//   }, 2000);
// }

// function CreateData(newdata, callback) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       datas.push(newdata);
//       let error = false;
//       if(!error){
//         resolve()
//       }else{
//         reject("Something Went Wrong")
//       }
//     }, 2000);
//   });
// }

// CreateData({name: "Bilal",professional:"Java Developer"}).then(getDatas).catch(err => console.error(err))

// async function Start(){
// await CreateData({name: "Bilal",professional:"Java Developer"})
// getDatas()
// }

// Start()

// function Clouser(a) {
//   console.log("Live Views: ", a);
//   let b = 10;
//   return function (c) {
//     return a + b + c;
//   };
// }

// let store = Clouser(10)(20);
// console.log(store)

// var sum = function (a, b, c) {
//   return {
//     getSumTwo: function () {
//       return a + b;
//     },
//     getSumThree: function () {
//       return a + b + c;
//     },
//   };
// };

// let store = sum(10,20,30);

// console.log(store.getSumTwo());
// console.log(store.getSumThree())

// let userDetails = {
//   name: "Syed Muhemin Ali",
//   age: 25,
//   Profession: "Full Stack Developer",
// };

// function getDetails(city,country){
//  console.log(this.name,city,country)
// }

// let userDetails2 = {
//   name: "Hammad",
//   age: 26,
//   Profession: "Frontend Developer"
// }

// let userDeatils3 = {
//   name: "Bilal",
//   age: 30,
//   Profession: "Backend Developer"
// }

// getDetails.call(userDetails,"Karachi","Pakistan");
// getDetails.apply(userDetails2,["Lahore","Pakistan"]);
// let res = getDetails.bind(userDeatils3,"Multan","Pakistan");

// res()

// const Obj = {
//   name: "Syed Muhemin Ali",
//   roll: 24,
//   getName: function () {
//     return this.name;
//   },
//   getRoll: function () {
//     return this.roll;
//   },
// };

// console.log(Obj)

// const Obj2 = {
//   roll: 1,
//   name: "Syed Bilal Ali",
//   __proto__: Obj
// }

// console.log(Obj2)

// Array.prototype.show= function(){
//   return this
// }

// let cities = ["Karachi"];

// console.log(cities.show())

// Array.prototype.ConvertIntoObj = function(){
//   let newObj = {};

//   this.forEach((element) =>{
//     newObj[element] = element
//   })

//   return newObj
// }

// console.log(cities.ConvertIntoObj())

// function myProto(name,email,roll){
//   this.name = name,
//   this.email = email,
//   this.roll = roll
// }

// const myproto = new myProto("Syed Muhemin Ali","abc@gmail.com",24);
// console.log(myproto);

// const array = [10,20,30,40,50];

// const newSet = new Set(array);

// newSet.delete(40);
// console.log(newSet)
// console.log(newSet.has(40));

// const userMap = new Map();
// userMap.set(1,"Syed Muhemin Ali");
// console.log(userMap)
// console.log(userMap.has(1))
// console.log(userMap.size)

// const user = { id: 101 };

// const userData = new Map();

// userData.set(user, {
//   name: "Ali",
//   role: "Developer"
// });

// console.log(userData.get(user));

// const PrivateData = new WeakSet();

// let obj1 = {name: "Syed Muhemin Ali"};
// const obj2 = {};

// console.log(PrivateData.add(obj1))
// console.log(PrivateData.add(obj2))
// console.log(PrivateData.delete(obj2))
// console.log(PrivateData.has(obj2))

// let parent = document.getElementById("parent");
// let child = document.getElementById("child");

// parent.addEventListener("click",function(event){
//   console.log("Parent Clicked")
// },true)

// child.addEventListener("click",function(event){
//   console.log("Child clicked")
// },true)

// function Addtion(a){
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }

// let res = Addtion(10)(20)(30);
// console.log(res)

// function add(a) {
//   return function (b) {
//     if (b) return add(a + b);
//     return a;
//   };
// }

// console.log(add(10)(20)(30)())

let sum = 0;
const Calc = (n) => {
  for (let i = 0; i <= n; i++) {
    sum += i;
  }

  return sum;
};

// const memorize = (fun) => {
//   let cache = {};
//   return function (...args) {
//     let n = args[0];
//     if (n in cache) {
//       console.log("Fetching from cache");
//       return cache[n]
//     }else{
//       console.log("Calculating result");
//       let result = fun(n);
//       cache[n] = result;
//       return result
//     }
//   };
// };

// console.time()
// const effient = memorize(Calc);
// console.log(effient(5))
// console.timeEnd()

// const memorize = (fun) =>{
//   let cache = {};
//   return function(...args){
//     let n = args[0];

//     if(n in cache){
//       console.log("Fetching Cache");
//       return cache[n]
//     }else{
//       console.log("Calculate Cache");
//       let result = fun(n);
//       cache[n] = result;
//       return result
//     }
//   }
// }

// let counter = 0;
// function getData(){
//   console.log("Fetching Api Data" + " " + counter++)
// }

// function DebounceFunction(call,d){
//   let timer;
//   return function(...args){
//     if(timer) clearTimeout(timer);
//     setTimeout(() => {
//       call()
//     }, d);
//   }
// }

// const betterButtonFunction = DebounceFunction(getData,1000)

// const myThrolling = (fn,d) =>{
//   return function(...args){
//     document.getElementById("myid").disabled = true
//     setTimeout(() => {
//       fn()
//     }, d);
//   }
// }

// const myFun = myThrolling(()=>{
//   document.getElementById("myid").disabled = false
// console.log("User Clicked")
// },5000)


function ReverseString(str){
  let reverse = "";

  for(let i = str.length -1; i >=0; i--){
    reverse = reverse += str[i]
  }
  return reverse;
}