let arr=[10,20,10,80,40,30]
max =arr[0];
arr.forEach(ele => {
      if(max <  ele){
        max= ele
      }
})
console.log(max)