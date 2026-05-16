/**
 * TypeScript မှာ Tuple ဆိုတာ array တစ်မျိုးပဲဖြစ်ပါတယ် ။
 * အထူးသဖြင့် ကွဲပြားတဲ့ data type တွေပါဝင်ပြီး ၊
 * Fix Length အဖြစ် သတ်မှတ်ရပါတယ် ။
 */

// type ColorTuple: [number, number, number];
// const redColor: ColorTuple = [255,0,0]

type Color = [number, number, number];
const redColor: Color = [255, 255, 0];
const [red, green, blue] = redColor;

type UseStateReturnType<T> = [T, (val: T) => void];
const useState = <T>(val: T): UseStateReturnType<T> => [val, (val: T) => {}];
const [val, setValue] = useState("");
