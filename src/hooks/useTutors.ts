import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, doc, onSnapshot, setDoc } from "firebase/firestore";
import { Tutor, TUTORS } from "@/lib/tutors";

export function useTutors() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tutorsRef = collection(db, "petralab_tutors");

    // Ascolta in tempo reale i tutor salvati su Firestore (nessuna sovrascrittura automatica)
    const unsub = onSnapshot(tutorsRef, (snapshot) => {
      const loadedTutors = snapshot.docs.map(doc => doc.data() as Tutor);

      // Se il nuovo tutor Enigmista ("enigmista") non è ancora presente su Firestore e non è stato rimosso manualmente,
      // lo aggiungiamo automaticamente una prima volta così appare subito in chat.
      const hasEnigmista = loadedTutors.some((t) => t.id === "enigmista");
      const alreadySeeded =
        typeof window !== "undefined" && localStorage.getItem("petralab_enigmista_seeded") === "1";

      if (!hasEnigmista && !alreadySeeded) {
        const enigmistaTutor = TUTORS.find((t) => t.id === "enigmista");
        if (enigmistaTutor) {
          loadedTutors.push(enigmistaTutor);
          if (typeof window !== "undefined") {
            localStorage.setItem("petralab_enigmista_seeded", "1");
          }
          setDoc(doc(db, "petralab_tutors", "enigmista"), enigmistaTutor).catch(console.error);
        }
      }

      setTutors(loadedTutors);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return { tutors, loading };
}
