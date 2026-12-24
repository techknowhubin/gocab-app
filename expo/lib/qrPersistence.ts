import AsyncStorage from "@react-native-async-storage/async-storage";

const PARTNER_REF_KEY = "xplorwing.partner.referral";
const CHECKIN_LOG_KEY = "xplorwing.checkins.local";

export interface LocalCheckInRecord {
  id: string;
  code: string;
  raw: string;
  timestamp: string;
}

/**
 * Strictly local on-device persistence for scanned QR partner codes and check-ins.
 * Zero writes to Supabase while the app is in read-only mode.
 */
export async function savePartnerReferralCode(code: string): Promise<void> {
  try {
    await AsyncStorage.setItem(PARTNER_REF_KEY, code.trim().toUpperCase());
  } catch {
    // ignore storage errors
  }
}

export async function getPartnerReferralCode(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(PARTNER_REF_KEY);
  } catch {
    return null;
  }
}

export async function recordLocalCheckIn(code: string, raw: string): Promise<LocalCheckInRecord[]> {
  const entry: LocalCheckInRecord = {
    id: `chk-${Date.now()}`,
    code,
    raw,
    timestamp: new Date().toISOString(),
  };
  try {
    const existingRaw = await AsyncStorage.getItem(CHECKIN_LOG_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as LocalCheckInRecord[]) : [];
    const updated = [entry, ...existing].slice(0, 20);
    await AsyncStorage.setItem(CHECKIN_LOG_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [entry];
  }
}

export async function getLocalCheckIns(): Promise<LocalCheckInRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(CHECKIN_LOG_KEY);
    return raw ? (JSON.parse(raw) as LocalCheckInRecord[]) : [];
  } catch {
    return [];
  }
}
