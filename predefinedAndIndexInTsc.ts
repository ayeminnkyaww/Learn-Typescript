// #TS - Predefined & index

// TypeScript မှာ Index Signature ကိုသုံးပြီး Object တစ်ခုအတွင်း predefined properties တွေကိုသတ်မှတ်နိုင်ပါတယ် ။

type StringObj = {
  [index: string]: string;
  name: string;
  address: string;
};

const user: StringObj = {
  name: "amk",
  address: "ygn",

  // Other Properties
  other: "values",
};
console.log(user.name);
console.log(user.other); // you can't access other properties
