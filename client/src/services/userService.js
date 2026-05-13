import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export const getUserData = async (uid) => {

  try {

    const userRef = doc(db, "users", uid);

    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {

      return userSnap.data();

    } else {

      return null;
    }

  } catch (error) {

    console.log(error);

    return null;
  }
};