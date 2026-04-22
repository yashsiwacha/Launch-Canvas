import { useState } from "react";
import { noticeTemplates } from "../data/mockData";

export default function NotificationsPage() {
  const [template, setTemplate] = useState(noticeTemplates[0]);
  const [message, setMessage] = useState(
    "Dear Parent, your ward's fee installment is due this week. Please clear payment to avoid class interruption."
  );
  const [sent, setSent] = useState(false);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
        <p className="text-sm text-slate-600">Send reminders and notices instantly.</p>
      </div>

      <form
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
          setTimeout(() => setSent(false), 2500);
        }}
      >
        <label className="block text-sm font-medium text-slate-700">
          Notice Type
          <select
            value={template}
            onChange={(event) => setTemplate(event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          >
            {noticeTemplates.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Message
          <textarea
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>

        <button className="rounded-md bg-brand-600 px-4 py-2 font-semibold text-white">Send to Parents & Students</button>
        {sent ? <p className="text-sm font-semibold text-emerald-700">Notification sent successfully.</p> : null}
      </form>
    </section>
  );
}
