// TypeScript မှာ Intersection (&) Operator ကို Type တွေကို ပေါင်းစပ် (combine) လုပ်ဖို့သုံးပါတယ်။  Type နှစ်ခု (သို့မဟုတ် ပိုများတဲ့ Type) ကို ပေါင်းစပ်ပြီး  အားလုံးရဲ့ property တွေ ပါဝင်တဲ့ Type အသစ်တစ်ခု ဖန်တီးနိုင်ပါတယ်။

type People = {
  name: string;
  age: number;
};

type AdminRole = {
  role: "admin" | "supervisor" | "user" | "guest";
};

type Admin = People & AdminRole;

const admin: Admin = {
  name: "AMK",
  age: 20,
  role: "admin",
};
