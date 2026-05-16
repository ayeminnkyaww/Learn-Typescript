// TypeScript Interface ကို interface keyword ကိုသုံးပြီး object type ကို ပြုလုပ်နိုင်ပါတယ် ။

interface User {
  id: string;
  name: string;
  age?: number;
  greet: () => void;
}

const user: User = {
  id: "102",
  name: "Aye Minn Kyaw",
  // `get` is optional
  greet: () => {},
};

// #Extending Interfaces
// Extending Interfaces ဆိုတာ Interface တစ်ခုကနေ အသစ်တိုးချဲ့ပြီး အသုံးပြုနိုင်တဲ့ နည်းလမ်း ဖြစ်ပါတယ် ။ လေ့လာခဲ့တဲ့ Intersection နဲ့ နည်းနည်းဆင်ပါတယ် Interface နှစ်ခုပေါင်းစပ်လိုက်တဲ့ ပုံစံမျိုးပါ ။

interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  role: string;
}

const employee: Employee = {
  name: "Alice",
  age: 30,
  role: "Developer",
};

// #Interface As Function
// interface keyword နဲ့  Function Type တစ်ခုအနေနဲ့ အခုလိုရေးသားအသုံးပြုနိုင်ပါတယ် ။

interface PrintFn {
  (str: string): void;
}

const print: PrintFn = (log) => {
  console.log(log);
};

print("33");
