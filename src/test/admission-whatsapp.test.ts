import { describe, expect, it } from "vitest";

import { buildAdmissionWhatsAppUrl } from "@/lib/admission-whatsapp";

describe("buildAdmissionWhatsAppUrl", () => {
  it("opens the school's WhatsApp with all enquiry details and the optional message", () => {
    const url = new URL(
      buildAdmissionWhatsAppUrl({
        fatherName: "Asha Kumar",
        studentName: "Ravi Kumar",
        mobile: "+91 98765 43210",
        address: "12 School Road, Siwan",
        classApplyingFor: "Class III",
        message: "Please share the admission details.",
      }),
    );

    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/919939690325");
    expect(url.searchParams.get("text")).toBe(
      [
        "Hello, I would like to enquire about admission at London Model Global Public School.",
        "Father name: Asha Kumar",
        "Student name: Ravi Kumar",
        "Mobile number: +91 98765 43210",
        "Address: 12 School Road, Siwan",
        "Class applying for: Class III",
        "Message: Please share the admission details.",
      ].join("\n"),
    );
  });

  it("omits an empty optional message", () => {
    const url = new URL(
      buildAdmissionWhatsAppUrl({
        fatherName: "Asha Kumar",
        studentName: "Ravi Kumar",
        mobile: "9876543210",
        address: "Shivdah, Siwan",
        classApplyingFor: "Nursery",
        message: "  ",
      }),
    );

    expect(url.searchParams.get("text")).not.toContain("Message:");
  });
});
