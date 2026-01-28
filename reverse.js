const sentance = "My name is nure alam shuvo";
let reverse = '';
for( const latter of sentance){
    // console.log(latter);
    reverse = latter+reverse;
}
console.log(reverse);

// sentance length
for ( i = 0; i < sentance.length; i++){
    console.log(i);
    console.log(sentance[i]);
}