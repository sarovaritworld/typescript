function firstDuplicate(numArr:number[]):{duplicate:number|null, index:number|null}{
    let seen = new Set<number>

    for(const [index, num ] of numArr.entries()){

        if(seen.has(num)){
           return {duplicate: num, index}
             
        }
        seen.add(num)
    }
    return {duplicate: null, index : null}
}

const numArr = [1,2,3,4,5,2,2,3,1]
console.log(firstDuplicate(numArr))