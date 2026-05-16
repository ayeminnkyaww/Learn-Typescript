// #TS - keyof
// type keys = keyof ObjectType

// Typescript မှာ keyof က Object တစ်ခုရဲ့ Keys (Property Names) တွေကို Union Type တစ်ခုအဖြစ်ပြန်ထုတ်ပေးနိုင်ပါတယ် ။  keyof ObjectType ရေးထုံးနဲ့ String Union တွေကို ရရှိသွားမှာပါ ။

interface User {
  id: string;
  name: string;
  age: number;
}

type PersonType = {
  name: string;
  age: number;
  status: "active" | "inactive";
};

type UserKeys = keyof User;
type PersonKeys = keyof PersonType;
const oneOfPersonKey: PersonKeys = "status";
const oneOfUserKey: UserKeys = "age";
