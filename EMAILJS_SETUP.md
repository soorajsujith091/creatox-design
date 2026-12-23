# EmailJS form delivery

The contact forms send to `mithun@creatoxdesigns.com`. Career applications send to `hr@creatoxdesigns.com`. Both continue to save submissions through the existing `/api/leads` flow.

Add these values to the local `.env` and to the Vercel project environment variables:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID=your_contact_template_id
NEXT_PUBLIC_EMAILJS_CAREER_TEMPLATE_ID=your_career_template_id
```

Create two EmailJS templates. In each template, set **To Email** to `{{to_email}}` and **Reply To** to `{{reply_to}}`.

Template variables:

- Both templates: `to_email`, `from_name`, `from_email`, `reply_to`, `phone`, `service`, `role`, `portfolio`, `message`.
- The career template can receive the uploaded CV using a **Form File Attachment** whose parameter name is `cv`.

The contact recipient is fixed by the site to `mithun@creatoxdesigns.com`; the career recipient is fixed to `hr@creatoxdesigns.com`. After adding the EmailJS IDs, restart the local dev server or redeploy so Next.js exposes the new `NEXT_PUBLIC_` values.
