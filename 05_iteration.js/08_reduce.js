const count = [1, 2, 3, 4];
// const initialvalue = 0;
const number = count.reduce(
  (acc, currval) => {
    console.log(`acc ${acc} value is ${currval}`);
    return acc + currval;
  },
  //   initialvalue
  0
);
console.log(number);
// [0+1+2]=3
// [0+1+2+3]=6
// [0+1+2+3+4]=10
// syntax
// const num = count.reduce((acc,val)=>acc+val,0)

const shoppingCart = [
  {
    itemName: "js course",
    price: 2999,
  },
  {
    itemName: "py course",
    price: 999,
  },
  {
    itemName: "mobile dev course",
    price: 5999,
  },
  {
    itemName: "data science course",
    price: 12999,
  },
];
const pay = shoppingCart.reduce((acc, item) => {
  return acc + item.price;
}, 0);
console.log(pay);
