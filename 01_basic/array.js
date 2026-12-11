let twosum = function ([num , target]){

    for (let i= 0; i< num.length; i++) {
        for(let j=i+1; j<num.lenth; j++ ){

        if (num[i]+num[j]===target){
            return [i,j]
        
    } 
      }     
}       
}   
console.log(twosum([2,7,11,15],9)) 