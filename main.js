const vowels = ['a', 'i', 'e', 'o', 'u'];

const userInput = prompt('ჩაწერეთ სიტყვა');

function test() {
   for(let i = 0; i < vowels.length; i++){
    if(userInput[0].toLowerCase() === vowels[i]){
      return `სიტყვა იწყება ხმოვანით, რომელიც არის ${userInput[0]}`;
    }else{
      return `სიტყვა არ იწყება ხმოვანით, რადგან ის არის ${userInput[0]}`;
    }
  } 
  console.log(
     vowels.find(e => e === userInput[0].toLowerCase()) ? 'ხმოვანია' : 'თანხმოვანია'
   );
}

 console.log(test());