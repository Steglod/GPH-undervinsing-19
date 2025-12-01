// For Loop


// Index som starter på 0 som skal telle til 10 med index + 1
for (let index = 0; index <= 10; index = index + 1) {
  console.log("Counting up " + index);
}
// Shorthand example:
for ( let i = 0; i <= 10; i++) {
  console.log(i)
}
 // Index som starter på 10 som skal telle ned til 0 med index - 1
for ( let index = 10; index >=0; index--) {
  console.log("Counting Down " + index)
}

const christmas = 24;
for (let index = 1; index <= christmas; index = index + 1) {
  console.log("Desember " + index)
}

const fruitBowl = ["Apple", "Bannana", "Orange", "Pear"]
console.log(fruitBowl)
for (let index = 0; index < fruitBowl.length; index++) {
  console.log("Fruit bowl contains: " + fruitBowl[index])
}

// forEach

fruitBowl.forEach((item) => {
  console.log("Frut bowl contains: " + item)
})


// Map

const smoothie = fruitBowl.map((fruit) => {
  console.log("There is " + fruit + " in my smoothie.");
  return "There is " + fruit + " in my smoothie.";
})
console.log(smoothie)

