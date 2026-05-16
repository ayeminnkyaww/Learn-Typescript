// #type Index Type

// * syntax
// type ObjectType = {
//   [index: KeyType]: ValueType;
// }

type NumberObj = {
  [index: number]: string;
};

const productNames: NumberObj = {
  1: "Laptop",
  2: "Phone",
  3: "Tablet",
};

console.log(productNames[1]);
