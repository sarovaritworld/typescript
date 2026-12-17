// /*
// P1 : count number of char in String
// str = "Apple"

// A=1
// p=2
// l=1
// e=1

// */


// function countCharFrequency(str:string):Map<string,number>{

//     let freqMap = new Map<string, number>

//     for(const char of str){

//         freqMap.set(char, (freqMap.get(char)||0)+1)

//     }

//     return freqMap
// }

// let inputStr = "Apple"

// console.log(countCharFrequency(inputStr))


/*

P2 - count occurance of number in num Array
numArr = [1,3,5,6,6,7]

1-1
3-1
5-1
6-2
7-1

*/


// function countNumFrequency(numArr:number):Map<number,number>{

//     let freqMap = new Map<number, number>

//     for(const char of numArr){

//         freqMap.set(char, (freqMap.get(char)||0)+1)

//     }

//     return freqMap
// }

// let numArr = [1,3,5,6,6,7]

// console.log(countNumFrequency(numArr))


/*

P3 - find duplicate number in num Array
numArr = [1,3,5,6,6,7,1,1]

1-1
3-1
5-1
6-2
7-1

*/


// function findDuplicateNumbers(numArr:number):number[]{

//     let freqMap = new Map<number, number>
//     let duplicates:number[] = []

//     for(const num of numArr){
//         freqMap.set(num, (freqMap.get(num)||0)+1)
//     }

//     for(const [num, count] of freqMap){
//         if(count>1){
//             duplicates.push(num)
//         }
//     }
//     return duplicates
// }

// let numArr = [1,3,5,6,6,7,1,1]

// console.log("Duplicate in Array are : ",findDuplicateNumbers(numArr))



/*

P4 - remove duplicate number in num Array
numArr = [1,3,5,6,6,7,1,1]

output = [1,3,5,6,7]

*/


// function findDuplicateNumbers(numArr:number):number[]{

//     let freqMap = new Map<number, number>
//     let duplicates:number[] = []

//     for(const num of numArr){
//         freqMap.set(num, (freqMap.get(num)||0)+1)
//     }
    
//     for(const [num, count] of freqMap){
//          duplicates.push(num)
        
//     }
//     return duplicates
// }

// let numArr = [1,3,5,6,6,7,1,1]
// console.log("Orignial Array : ", numArr)
// console.log("Array after reoving Duplicate : ",findDuplicateNumbers(numArr))


/*

P5 - find largest and second largest in num Array
numArr = [1,3,5,6,6,7,1,1]

output
largest : 7
second largest : 6

*/


// function findLargest(numArr:number):{largest:number | null, secondLargest:number | null}{

//     let freqMap = new Map<number, number>
//     let duplicates:number[] = []

//     for(const num of numArr){
//         freqMap.set(num, (freqMap.get(num)||0)+1)
//     }
    
//     for(const [num, count] of freqMap){
//         duplicates.push(num)   
//     }
    
//     let sortedArray = duplicates.sort()
//     console.log("sorted Array", sortedArray)
//     return {largest : sortedArray[(sortedArray.length)-1], secondLargest : sortedArray[(sortedArray.length)-2]}
// }

// let numArr = [1,3,5,6,6,7,1,1]

// console.log("Largest ",findLargest(numArr).largest)
// console.log("Second Largest ",findLargest(numArr).secondLargest)

/*


P6 - find first repeated element in num Array
numArr = [1,3,5,6,1,7,1,1]

output : 1


*/


// function findFirstDuplicate(numArr:number):number | null{

//     let numSet = new Set<number>()

//     for(const num of numArr){

//         if(numSet.has(num)){
//             return num
//         } 
        
//         numSet.add(num)
//     }
//     return null

// }

// let numArr = [1,3,5,6,6,7,1,1]

// console.log("First duplicate is  ",findFirstDuplicate(numArr))




// /*


// P7 - find first repeated element in num Array with Index
// numArr = [1,3,5,6,1,7,1,1]

// output : number : 1 index : 4


// */


// function findFirstDuplicate(numArr:number[]):{duplicate:number|null, index:number|null}{

//     let duplicate:number 
//     let index: number

//     let numSet = new Set<number>()

//     for(const [index, num] of numArr.entries()){

//         if(numSet.has(num)){
//             return {duplicate:num, index:index}
//         } 
        
//         numSet.add(num)
//     }
//     return { duplicate: null, index: null };

// }
// let numArr = [1,3,5]
// console.log(findFirstDuplicate(numArr))


// /*


/*
P8 - find first non repeating element in num Array with Index
numArr = [1,3,5,6,1,7,1,1]

output : number : 1 index : 4


*/


// function findFirstDuplicate(numArr:number[]):{duplicate:number|null, index:number|null}{

//     let duplicate:number 
//     let index: number

//     let numSet = new Set<number>()

//     for(const [index, num] of numArr.entries()){

//         if(numSet.has(num)){
//             return {duplicate:num, index:index}
//         } 
        
//         numSet.add(num)
//     }
//     return { duplicate: null, index: null };

// }
// let numArr = [1, 3, 5, 6, 6, 7, 1, 1]
// console.log(findFirstDuplicate(numArr))




/*

p8 : find missing number in numArr

let numArr = [1, 99,100,101,201]
output : [3,6]

*/



// function findMissingNumber(numArr:number[]):number{
//     const n:number = numArr.length
//     let actualSum = numArr.reduce((sum,num)=>sum+num,0)
//     let expectedSum = n*(n+1)/2 

//     let missedNumber =  expectedSum-actualSum
//     return missedNumber

// }
// let numArr = [0,1,2,3,5,6,7,8,9]
// console.log(findMissingNumber(numArr))


// function findMissingNumber(numArr:number[]):number[]{
//     let max = Math.max(...numArr)
//     let min = Math.min(...numArr)
//     let missingNumArr:number[] = []

//     for(let i=min; i<=max; i++ ){
//         if(!numArr.includes(i)){
//             missingNumArr.push(i)
//         }

//     }
//     return missingNumArr

// }
// let numArr = [0,1,1,2,2,2,3,5,6,7,8,9,15]
// console.log(findMissingNumber(numArr))



/*

p9 : find missing number in numArr

let numArr = [1,1,1,1,2,3,5,1,6,7,8]
output : 1-4

*/


// function findOccuranceX(numArr:number[]):Map<number, number>{

//     let freqMap = new Map<number, number>

//     for(const num of numArr){
//         freqMap.set(num, (freqMap.get(num)||0)+1)
//     }

//     return freqMap
   
// }
// let numArr = [1,3,5,6,6,7,1,1]

// console.log(`1 repeated ${(findOccuranceX(numArr)).get(1)} times`)


/* p10:target sum

let numArr = [1,2,3,5,6,6,7,1,1]
target = 9
o/p : [3,6] [2,7]

*/

// function targetSum(numArr: number[]): number[][] {

//     let targetArr: number[][] = [];
//     let target = 9;

//     for (let i = 0; i < numArr.length; i++) {

//         for (let j = i + 1; j < numArr.length; j++) {

//             if (numArr[i] + numArr[j] === target) {
//                 targetArr.push([numArr[i], numArr[j]]);
//             }
//         }
//     }
//     return targetArr;
// }

// let numArr = [1, 2, 3, 5, 6, 6, 7, 1, 1];

// console.log(targetSum(numArr));


//p11: find smallest number in number
//let num= 102345
//o/p = 0

// let numbs= 1023455564655
// let numArr:number[] = []

// for(const num of numbs.toString()){
//     numArr.push(Number(num))
// }
// numArr.sort()

// console.log("smallest", numArr[0])
// console.log("Largest", numArr[(numArr.length-1)])



// p12: find prime number


function primeNumber(min:number, max:number):number[]{
    
    
    let primeNums:number[]=[]
    for(let i=min;i<=max;i++){
        let counter = 0;

        if (i < 2) {
            continue;
        }

       for(let j=2;j<i;j++){
        if(i%j==0){
            counter++
            break
        }
       }
       if(counter==0){
        primeNums.push(i)
       }
    }

    return primeNums

}

console.log(primeNumber(1,20))