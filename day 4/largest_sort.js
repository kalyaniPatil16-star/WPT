function max(arr){
 arr.sort((a,b) => a-b)
 return arr[arr.length-1]
}

let arr=[10,20,10,80,40,30]
console.log("The largest element of array is ",max(arr));
