import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// Ganti seluruh nilai di bawah dengan konfigurasi Web App milik project: kasir-tikum
const KASIR_TIKUM_CONFIG = {
  apiKey: "ISI_API_KEY_KASIR_TIKUM",
  authDomain: "kasir-tikum.firebaseapp.com",
  projectId: "kasir-tikum",
  storageBucket: "kasir-tikum.firebasestorage.app",
  messagingSenderId: "ISI_SENDER_ID",
  appId: "ISI_APP_ID"
};

export const app = initializeApp(KASIR_TIKUM_CONFIG);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function ensureAuth() {
  if (auth.currentUser) return auth.currentUser;
  const cred = await signInAnonymously(auth);
  return cred.user;
}

const toNum = (v, fallback) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

export async function loadPayrollRules(rulesDocId = "tikum01") {
  const snap = await getDoc(doc(db, "payroll_rules", rulesDocId));
  const d = snap.exists() ? snap.data() : {};
  const s = d.shifts || {};

  return {
    timezone: d.timezone || "Asia/Makassar",
    lateToleranceMin: toNum(d.late_tolerance_min, 10),
    lateDeductionPerMin: toNum(d.late_deduction_per_min, 1000),
    overtimeRatePerHour: toNum(d.overtime_rate_per_hour, 15000),
    shifts: {
      pagi: {
        label: s.pagi?.label || "pagi",
        start: s.pagi?.start || "09:00",
        end: s.pagi?.end || "16:30",
        pay: toNum(s.pagi?.pay, 30000)
      },
      sore: {
        label: s.sore?.label || "sore",
        start: s.sore?.start || "16:00",
        end: s.sore?.end || "23:30",
        pay: toNum(s.sore?.pay, 30000)
      },
      long: {
        label: s.long?.label || "long shift",
        start: s.long?.start || "09:00",
        end: s.long?.end || "23:30",
        pay: toNum(s.long?.pay, 60000)
      }
    }
  };
}
