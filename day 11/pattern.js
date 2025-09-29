let a = process.argv[2]

if(a>0 && a<6){


for(i= a ;i >0 ;i--)
    {
    for(j = i; j > 0 ;j--)
    {
    process.stdout.write("*")
    }
console.log();
}
}
else{
    console.log("Enter number between 1 to 5");
}