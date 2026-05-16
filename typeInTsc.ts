// type CustomType = type;
// type is useful for reuseable var, func, etc.

type StringOrNumber = string | number;

const str: StringOrNumber = "asdkf";
const nubmer: StringOrNumber = 10;

// လက်တွေ့မှာတော့ Object Type တွေကို Custom Type တည်ဆောက်ပြီး
// အသုံးပြုတာများပါတယ် ။ ပိုပြီးရှင်းလင်းသွားသလို ၊ ခဏခဏ
// ပြန်လည် အသုံးပြုချနိုင် (Resuable) ဖြစ်သွားတာကြောင့် ဖြစ်ပါတယ် ။

type PersonType = {
  name: string;
  age: number;
  status: "active" | "inactive";
};

const personOne: PersonType = {
  name: "aye",
  age: 23,
  status: "active",
};

const personTwo: PersonType = {
  name: "minn",
  age: 23,
  status: "active",
};
