/* Tetapan aplikasi.
 * Selepas deploy Google Apps Script sebagai Web App, tampal URL /exec di bawah.
 * Jika dibiarkan kosong, aplikasi tetap berfungsi sepenuhnya secara luar talian
 * (kemajuan disimpan dalam peranti sahaja).
 */
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzjYDwUqaKprnF0OnexTv851eqO8uzHjugye20RD_8lZK7owUrYi574cWqNBw7y-Ssj/exec",            // cth: "https://script.google.com/macros/s/AKfycb.../exec"
  API_KEY: "usrah-fasa1", // mesti sama dengan API_KEY dalam Code.gs
  PASS_PERCENT: 70,
  // Firebase Authentication (emel + kata laluan). Salin dari Firebase Console >
  // Project settings > General > Your apps > Web app > SDK setup (Config).
  // Jika apiKey kosong, aplikasi guna akaun tempatan dalam peranti (mod luar talian).
  FIREBASE: {
    apiKey: "AIzaSyA9nYti6Y2OV7FvCpf_RofqT4JRep0iCik",
    authDomain: "e-module-smart-circle.firebaseapp.com",
    projectId: "e-module-smart-circle",
    storageBucket: "e-module-smart-circle.firebasestorage.app",
    messagingSenderId: "871767677607",
    appId: "1:871767677607:web:8b6c05c636e22148ea1982"
  },       // markah lulus kuiz (%)
  APP_VERSION: "1.2.0"
};
