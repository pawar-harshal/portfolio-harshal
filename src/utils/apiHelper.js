import config from "../data/config";

/**
 * Contact form submission — posts straight to FormSubmit.co's AJAX
 * endpoint (https://formsubmit.co/ajax/<email>), the same zero-backend
 * service the old static portfolio used. No server of our own to run
 * or keep SMTP credentials on; FormSubmit relays the email and
 * replies with JSON so the UI can still show a loading/success/error
 * state exactly like before.
 */
export const sendContactMessageService = async (values) => {
  const response = await fetch(config.api.contact, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      _subject: values.subject ? `Portfolio contact: ${values.subject}` : "New portfolio contact form submission",
      message: values.message,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to send message.");
  }

  return response.json();
};
