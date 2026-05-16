/**
 * function type တစ်ခုကို ပြုလုပ်မယ်ဆိုရင် Parameter type ရယ်
 * ၊ Return type ရယ် သတ်မှတ်ပေးဖို့လိုပါတယ် ။ Parameter
 * မပါဘူးဆိုရင် () empty parameter အနေနဲ့
 * ရေးသားလို့လည်းရပါတယ်။
 */
// type Func = (param: type) => type;

// Arrow Function
const addFn = (x: number, y: number): number => {
  return x + y;
};

// Normal function
function addFnNormal(x: number, y?: number): void {
  console.log(y);
}

const addFunExpression = function (): void {};

addFn(10, 10);

type Func = (x: number, y: number) => number;

// Function Overloading
// Function Overloading ဆိုတာက function တစ်ခုပဲ သုံးပြီး အမျိုးမျိုးသော Parameter type တွေ ၊ Return type တွေကို သီးခြားသတ်မှတ်ဖို့ ဖြစ်ပါတယ် ။

// Different Input Types ကို Handle လုပ်နိုင်ဖို့

// Code Readability & Maintainability တိုးစေဖို့

// Function name တစ်ခုပဲ သုံးပြီး အမျိုးမျိုးသော လုပ်ဆောင်မှုများစွာ ဖန်တီးနိုင်ဖို့ ဖြစ်ပါတယ် ။

// ဥပမာ အနေနဲ့ Parameters (၂) မျိုးလက်ခံမယ့် add function ကို စဉ်းစားကြည့်ပါမယ် ။ Idea က number နှစ်လုံးထည့်ရင် ပေါင်းပေးမယ် ၊ string နှစ်လုံးထည့်ရင် string (၂) ခုကို concat လုပ်ပေးလိုက်မယ် ။

// Function Overloading ကို အသုံးပြုပြီး ရေးသားကြပါမယ် ။

// သူ့မှာ အပိုင်း (၂) ပိုင်းပါဝင်ပါတယ် ပထမအပိုင်းက Signature သတ်မှတ်ခြင်း ၊ ဒုတိယ အပိုင်းက Code Implementation လုပ်ခြင်းပဲ ဖြစ်ပါတယ် ။

// * Signature သတ်မှတ်ခြင်း
// * အရင်ဆုံး function keyword ကို သုံးပြီး ကိုယ်ဖြစ်စေချင်တဲ့ signature ကို ရေးသားရမှာဖြစ်ပါတယ်

function add(a: number, b: number): number;
function add(a: string, b: string): string;

// Implementation
function add(a: number | string, b: number | string): number | string {
  if (typeof a === "string" && typeof b === "string") {
    return a.concat(b);
  }

  if (typeof a === "string" && typeof b === "string") {
    return a + b;
  }

  throw new Error("Invalid arguments");
}

const resultNumber = add(10, 20);
const resultString = add("hello, ", "TS");
