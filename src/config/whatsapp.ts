export const WHATSAPP_NUMBERS = ["923219986707", "923139986707"] as const;
export const WHATSAPP_NUMBER: string = WHATSAPP_NUMBERS[0];

export function normalizeWhatsAppNumber(number: string): string {
  const digits = number.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return `92${digits.slice(1)}`;
  return digits;
}

export const isWhatsAppNumberConfigured = (): boolean => {
  return WHATSAPP_NUMBERS.every((number) => /^\d{8,15}$/.test(number));
};

export const whatsappMessages = {
  homepage: "Hello, I would like to know more about Holistic Health Curative.",
  appointment:
    "Hello, I would like to request an appointment at Holistic Health Curative.",
  general:
    "Hello, I would like to enquire about your clinic and services.",
  service: (serviceName: string) =>
    `Hello, I selected ${serviceName} on the Holistic Health Curative website. Please share more details, availability, and how I can book a consultation.`,
  practitioner: (practitionerLabel: string) =>
    `Hello, I would like to enquire about a consultation with ${practitionerLabel} at Holistic Health Curative.`,
  equipment: (equipmentName: string) =>
    `Hello, I would like to enquire about the availability of ${equipmentName} at Holistic Health Curative.`,
  article: (topicTitle: string) =>
    `Hello, I read your Health Library guide on "${topicTitle}" and would like to enquire about holistic support at Holistic Health Curative.`,
} as const;

export function getWhatsAppUrl(
  message: string,
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const target = normalizeWhatsAppNumber(phoneNumber);
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}
