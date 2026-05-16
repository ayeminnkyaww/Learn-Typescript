// #TS - readonly
type MyType = {
  readonly property: string;
};

let noArray: readonly number[] = [1, 2];

// TypeScript မှာ readonly ဟာ property (သို့) array ကို read-only (ဖတ်လို့ရပဲရအောင်) သတ်မှတ်နိုင်တဲ့ keyword ဖြစ်ပါတယ် ။ မှားယွင်းပြီး ထည့်မိတာမျိုး ပြောင်းလဲတာမျိုးကို ကာကွယ်ချင်တဲ့အခါ သုံးကြပါတယ် ။ Modify လုပ်လို့မရပါဘူး ။

// #Readonly property
type Person = {
  readonly id: number;
  name: string;
};

const user: Person = {
  id: 1,
  name: "Aye",
};

user.id = 2;

// #Readonly Array
// TypeScript မှာ array တွေကိုလည်း readonly keyword နဲ့ push, pop, shift, unshift method တွေကို သုံးလို့မရအောင် ထိန်းနိုင်ပါတယ် ။

const nums: readonly number[] = [1, 2, 3];
nums.push(2);
