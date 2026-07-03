import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const contactRef = collection(db, 'contactRequests');

export const getContactRequests = async () => {
  const snapshot = await getDocs(contactRef);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
};

export const createContactRequest = async (request) => {
  return addDoc(contactRef, request);
};

export const updateContactRequest = async (id, data) => {
  const requestRef = doc(db, 'contactRequests', id);
  return updateDoc(requestRef, data);
};

export const deleteContactRequest = async (id) => {
  const requestRef = doc(db, 'contactRequests', id);
  return deleteDoc(requestRef);
};
