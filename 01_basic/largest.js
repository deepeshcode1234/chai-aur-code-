function largestele(){

    let largest = arr[0]

    for (let i = 0; i< arr.length; i++) {
    
     if(arr[i]>largest){
         largest = arr[i];
     }
    }   
    return largest;


}

console.log(largestele[12,23,11,26,78]);