let arr=[20,10,90,30,50,80]
let max=arr[0];
for( let i=1 ;i <= arr.length ;i++)
    {
      if(max <arr[i])
      {
        max=arr[i];
      }
}
console.log(max)