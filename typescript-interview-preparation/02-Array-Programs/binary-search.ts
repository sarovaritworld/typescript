

let intArr:number[] = [0,0,0,0,0,1,1,0,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,1,1,1,1,1]


let count = 0;
let max=0;


for(let i = 0; i<=intArr.length; i++){

    if(intArr[i]==1){
        count++
        if(max<count){
            max=count
        }
        
    }else{
        count = 0
    }

}

console.log(max)

/*

11 - 1
1111 - 1
1111111-6

*/


function bSearch(numArr:number[]):number{
    let counter:number = 0;
    let numCount:number[] = [];

    for(let num of numArr){

        if(num == 1){
            counter+=1;
        }else{
            numCount.push(counter);
            counter = 0;
        }
    }
    let max = Math.max(...numCount)
    return max
}


console.log(bSearch(intArr))




   