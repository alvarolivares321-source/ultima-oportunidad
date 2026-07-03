import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const productsRef = collection(db, 'products');

export const getProducts = async () => {
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
};

export const createProduct = async (product) => {
  return addDoc(productsRef, product);
};

export const updateProduct = async (id, product) => {
  const productRef = doc(db, 'products', id);
  return updateDoc(productRef, product);
};

export const deleteProduct = async (id) => {
  const productRef = doc(db, 'products', id);
  return deleteDoc(productRef);
};
