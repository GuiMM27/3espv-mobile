import { addDoc, collection, deleteDoc, doc, getDocs, limit, onSnapshot, orderBy, query, QueryDocumentSnapshot, serverTimestamp, startAfter, updateDoc, where } from "firebase/firestore";
import { db } from "../config/firebase";
import { User } from "../types/User";

const COLLECTION_NAME = "users";

export async function createUser(user: User) {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        name: user.name,
        email: user.email,
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function getUsers(): Promise<User[]> {
    const snapshot = await getDocs(collection(db, COLLECTION_NAME));
    return snapshot.docs.map((document) => ({
        id: document.id,
        name: document.data().name,
        email: document.data().email,
    }));
}

export async function updateUser(id: string, user: Partial<User>) {
    const userRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(userRef, {
        ...user,
        updatedAt: serverTimestamp(),
    });
}

export async function deleteUser(id: string) {
    const userRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(userRef);
}

export function subscribeToUsers(callback: (users: User[]) => void) {
    const q = query(collection(db, COLLECTION_NAME), orderBy("name"));
    return onSnapshot(q, (snapshot) => {
        const users = snapshot.docs.map((document) => ({
            id: document.id,
            name: document.data().name,
            email: document.data().email,
        }));
        callback(users);
    });
}