import "server-only";
import { supabaseRequest } from "@/services/supabase";
import type { ContactFormValues } from "@/lib/validation";

export async function saveContactMessage(values: ContactFormValues): Promise<void> {
  await supabaseRequest("contact_messages", {
    method: "POST",
    body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
  });
}
