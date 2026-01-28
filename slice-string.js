// slice string
const myName = 'NureAlam';
console.log(myName.slice(0, 4)); //string er index number use kore string ke slice kora jay

// string split
const sentance = "My name is nure alam shuvo and i am a programmer";
console.log(sentance.split(' ')); //single cotation dia kono space na dile sob latter ke alada kore dey

// split a latter in a sentance
const sentace2 = "My name is nure alam shuvo and i am a programmer";
console.log(sentace2.split('a')); // a ke sorai dibe

// spilt use kore string er onek gula value ke alada kora
const friendsStr = "Nirob, Shuvo, Rakib, Habib, Apon";
console.log(friendsStr.split(','));

// array theke value join
const realFriends = ["Rakib", "Apon", "Arafat", "Sujon", "Habib"];
console.log(realFriends.join(' + '));