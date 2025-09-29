let arr=[10,20,10,80,40,30]
let a= 3;

switch(a){
    case 1 : {
        console.log("array element pop")
      arr.pop()
      console.log(arr);
      break;
    }
    case 2 : {
      console.log("array element push")
      arr.push(90)
      console.log(arr);
      break;
    }
    case 3 : {
        console.log("array unshift")
      arr.unshift(40)
      console.log(arr);
      break;
    }
    case 4 : {
        console.log("array shift")
      arr.shift()
      console.log(arr);
      break;
    }
}