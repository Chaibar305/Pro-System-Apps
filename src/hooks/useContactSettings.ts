'use client';

import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { ContactSettings } from '@/types';

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  whatsappNumber: '212603660658',
  whatsappDisplay: '06 03 66 06 58',
  phoneNumbers: '06 03 66 06 58',
  email: 'machaibare@gmail.com',
  address: 'Rabat & Casablanca, Maroc — Rayonnement National & International',
  workingHours:
    "Lundi - Samedi : 08h30 - 19h00 | Astreinte 24/7 pour contrats d'infogérance",
};

export function useContactSettings() {
  const [contact, setContact] = useState<ContactSettings>(
    DEFAULT_CONTACT_SETTINGS
  );
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const docRef = doc(db, 'settings', 'contact');
    const unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setContact({
            whatsappNumber:
              String(data.whatsappNumber || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.whatsappNumber,
            whatsappDisplay:
              String(data.whatsappDisplay || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.whatsappDisplay,
            phoneNumbers:
              String(data.phoneNumbers || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.phoneNumbers,
            email:
              String(data.email || '').trim() || DEFAULT_CONTACT_SETTINGS.email,
            address:
              String(data.address || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.address,
            workingHours:
              String(data.workingHours || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.workingHours,
          });
        } else {
          setContact(DEFAULT_CONTACT_SETTINGS);
        }
        setLoading(false);
      },
      () => {
        setContact(DEFAULT_CONTACT_SETTINGS);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { contact, loading };
}
