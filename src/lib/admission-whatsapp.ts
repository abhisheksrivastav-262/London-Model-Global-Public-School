export interface AdmissionEnquiry {
  fatherName: string;
  studentName: string;
  mobile: string;
  address: string;
  classApplyingFor: string;
  message: string;
}

const ADMISSIONS_WHATSAPP_NUMBER = "919939690325";

export function buildAdmissionWhatsAppUrl(enquiry: AdmissionEnquiry): string {
  const lines = [
    "Hello, I would like to enquire about admission at London Model Global Public School.",
    `Father name: ${enquiry.fatherName.trim()}`,
    `Student name: ${enquiry.studentName.trim()}`,
    `Mobile number: ${enquiry.mobile.trim()}`,
    `Address: ${enquiry.address.trim()}`,
    `Class applying for: ${enquiry.classApplyingFor.trim()}`,
  ];
  const message = enquiry.message.trim();

  if (message) {
    lines.push(`Message: ${message}`);
  }

  return `https://wa.me/${ADMISSIONS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
