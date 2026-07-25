import { Mail, Phone, MailCheck, MailWarning } from "lucide-react";
import { readManifest, type Enquiry } from "@/lib/storage";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const enquiries = await readManifest<Enquiry[]>("enquiries", []);

  return (
    <div>
      <h1 className="font-display text-3xl text-ivory">Enquiries</h1>
      <p className="mt-2 text-sm text-steel-300">
        Everyone who has submitted the enquiry form, newest first.
      </p>

      <div className="mt-8">
        {enquiries.length === 0 ? (
          <p className="text-sm text-steel-500">No enquiries yet.</p>
        ) : (
          <div className="space-y-4">
            {enquiries.map((e) => (
              <div key={e.id} className="panel-brushed p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg text-ivory">{e.name}</p>
                    <p className="mt-1 text-xs text-brass">{e.interest}</p>
                  </div>
                  <div className="flex items-center gap-3 text-right">
                    <span className="text-xs text-steel-500">
                      {formatDate(e.submittedAt)}
                    </span>
                    {e.emailed ? (
                      <span title="Emailed to you" className="text-signal">
                        <MailCheck size={16} />
                      </span>
                    ) : (
                      <span title="Not emailed — check RESEND_API_KEY" className="text-steel-700">
                        <MailWarning size={16} />
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-5 text-sm text-steel-300">
                  <a href={`tel:${e.phone}`} className="flex items-center gap-2 hover:text-brass focus-ring">
                    <Phone size={14} /> {e.phone}
                  </a>
                  <a href={`mailto:${e.email}`} className="flex items-center gap-2 hover:text-brass focus-ring">
                    <Mail size={14} /> {e.email}
                  </a>
                </div>
                {e.message && (
                  <p className="mt-4 border-t border-shaft-line pt-4 text-sm leading-relaxed text-steel-300">
                    {e.message}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
