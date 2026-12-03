let intArr:number[] = [0,4,6,7,3,5,6,3,6,7,4,2,3,1,1,1,1,1,1,1];


function numCuont(nums:number[]):Map<number, number>{
    let numFrequency = new Map<number, number>();
   
    for(let num of nums){
        numFrequency.set(num, (numFrequency.get(num)||0)+1)
    }
    return numFrequency
}

console.log(numCuont(intArr))

let res =numCuont(intArr)
for (const [num, count] of res){
    
    console.log(`${num} -> ${count}`)
}


// function numCuont(nums:number[]){
//     let numFrequency = new Map<number, number>();
   
//     for(let num of nums){
//         numFrequency.set(num, (numFrequency.get(num)||0)+1)
//     }
//      console.log(numFrequency)
// }

// numCuont(intArr)