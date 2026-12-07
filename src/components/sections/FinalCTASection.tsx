import { whatsappMessages } from "@/config/whatsapp";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";

interface FinalCTASectionProps {
  headline?: string;
  subcopy?: string;
  whatsappMessage?: string;
  from?: "ivory" | "sage";
}

export function FinalCTASection({
  headline = "Begin with a conversation.",
  subcopy = "Message Holistic Health Curative on WhatsApp for consultations or clinic enquiries in Abbottabad.",
  whatsappMessage = whatsappMessages.appointment,
  from = "ivory",
}: FinalCTASectionProps) {
  return (
    <FinalCTA
      title={headline}
      subcopy={subcopy}
      whatsappMessage={whatsappMessage}
      from={from}
    />
  );
}
