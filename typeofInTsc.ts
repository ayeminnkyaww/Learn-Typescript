// #TS -typeof

// typeof ကို JavaScript runtime မှာ သုံးမယ်ဆိုရင် variable ရဲ့ type ကို string အနေနဲ့ return ပြန်ပါမယ်။
// TypeScript ရေးသားနည်းမှာ typeof ကို သုံးမယ်ဆိုရင်တော့ variable ရဲ့ Type Structure ကို ပြန်ရမှာဖြစ်ပါတယ် ။

const appConfig = {
  appName: "MyCoolApp",
  env: "default",
};

type ConfigType = typeof appConfig;

const devConfig: ConfigType = {
  appName: "MyCoolAppDev",
  env: "dev",
};

const ProdConfig: ConfigType = {
  appName: "MyCoolAppProd",
  env: "prod",
};

// keyof typeof တွဲရေးခြင်း
const user = {
  name: "aye minn Kyaw",
  age: 23,
};

type UserType = typeof user;
type KeysOfUserType = keyof UserType;

type KeysOfUserType = keyof typeof user;

const a: KeysOfUserType = "name";
