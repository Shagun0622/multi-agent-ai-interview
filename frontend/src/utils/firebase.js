
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDzVDvQImUyTqIQVEWJnYytB4ffuiK2uw0",
  authDomain: "fresherai-prod.firebaseapp.com",
  projectId: "fresherai-prod",
  storageBucket: "fresherai-prod.firebasestorage.app",
  messagingSenderId: "687878933006",
  appId: "1:687878933006:web:2c6d411ef1e900d8460a5f"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
