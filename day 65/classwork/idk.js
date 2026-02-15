//1 davaleba
const fruit=["apple", "banana"]
fruit.push("kiwi")
console.log(fruit)
//2 davaleba 
const items=[10,30,40,100,150]
console.log(items.length)
items.push(200)
items.push(1020)
console.log(items.length)
//3 davaleba
let numbers=[50,900,1000000,39]
let removed=numbers.pop()
console.log(removed)
console.log(numbers)
//4 davaleba 
let text="hello world"
let messege=[]
messege.push(text)
console.log(messege.length);
//5 davaleba: შექმენი ობიექტი counter. ობიექტს ქონდეს მეთოდი სადაც უკვე შექმნილ count-s (key-ს) დაემატება 1. ეს უნდა გამეორდეს 50 ჯერ. დაგჭირდება for loop.
const counter={
    count: 0,
    addone(){
        this.count +=1
    }
}
for(let i =0;i< 50;i++){
    counter.addone()
}
console.log(counter.count)
//6 შექმენი ობიექტი sum რომელიც გამოიტანს 1 დან 20 მდე რიცხვების ჯამს
let sum={
    total: 0,
    calcolator(){
        for(let i =1;i < 20;i++){
            this.total +=i
        }
        return this.total
    }
}
console.log(sum.calcolator())
