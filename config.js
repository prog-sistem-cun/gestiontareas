// Configuración del proyecto de Firebase (no es secreta: Firebase la diseña para ir en la página;
// la protección real está en las reglas de Firestore y en los dominios autorizados).
export const FIREBASE = {
  apiKey: "AIzaSyCLMhzPvKq62RD-S3aBCd2dZQLiEgjN7U4",
  authDomain: "gestiontareas-50e30.firebaseapp.com",
  projectId: "gestiontareas-50e30",
  storageBucket: "gestiontareas-50e30.firebasestorage.app",
  messagingSenderId: "759163580792",
  appId: "1:759163580792:web:14345841a46bf0d806188d"
};

// Correos con permiso de coordinación (deben coincidir con los de las reglas de Firestore).
export const ADMINS = [
  "viviana_cabrerac@cun.edu.co",
  "juan_sanchezpor@cun.edu.co"
];
