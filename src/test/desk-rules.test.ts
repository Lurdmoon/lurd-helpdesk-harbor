import { describe, expect, it } from "vitest";
import {
  canManageSettings,
  creditCost,
  slugify,
  STARTER_CREDITS,
  STATUSES,
  TICKET_PRICE_NAIRA,
  whatsappLink,
} from "@/lib/desk-rules";
describe("LurdDesk business rules", () => {
  it("gives a new desk 50 free ticket credits", () => expect(STARTER_CREDITS).toBe(50));
  it("prices each additional ticket at 100 Naira", () => expect(TICKET_PRICE_NAIRA).toBe(100));
  it("does not consume credits for walk-in quick tickets", () => expect(creditCost(true)).toBe(0));
  it("consumes one credit for an online ticket", () => expect(creditCost(false)).toBe(1));
  it("locks rates and settings for staff", () => expect(canManageSettings("staff")).toBe(false));
  it("allows the owner to manage settings", () => expect(canManageSettings("owner")).toBe(true));
  it("uses Pending, Working, Waiting, and Done statuses", () =>
    expect(STATUSES).toEqual(["Pending", "Working", "Waiting", "Done"]));
  it("produces a usable branded slug", () =>
    expect(slugify("Apex Digital Hub")).toBe("apex-digital-hub"));
  it("encodes WhatsApp handoffs and removes formatting from the number", () =>
    expect(whatsappLink("+234 801 234 5678", "Ticket #204 ready")).toBe(
      "https://wa.me/2348012345678?text=Ticket%20%23204%20ready",
    ));
});
