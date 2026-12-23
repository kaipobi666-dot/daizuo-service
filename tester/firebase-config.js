// 封測互助平台 Firebase 設定（獨立專案，勿用 popo-shuya / kaibo-license）
// 建好專案後把 Firebase Console 的 web config 貼進來，App 自動切雲端模式：
// Google 登入、信箱密碼、Firestore users/apps/tests 同步。
// 未設定（null）時 App 走本機模式，Google 按鈕誠實標示待啟用。
window.TESTER_FIREBASE_CONFIG = null;
// 範例：
// window.TESTER_FIREBASE_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "tester-platform-xxxx.firebaseapp.com",
//   projectId: "tester-platform-xxxx",
//   storageBucket: "tester-platform-xxxx.appspot.com",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abcdef"
// };
