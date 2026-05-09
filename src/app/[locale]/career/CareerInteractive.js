import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "../../../i18n/navigation";
import Card from "../../../components/ui/Card";
import Stagger from "../../../components/motion/Stagger";
import StaggerItem from "../../../components/motion/StaggerItem";

/**
 * Role list. No interactive modal — the Apply button is a Link to
 * /contact pre-populated with the role title in the subject query
 * (so context is preserved when form submission is wired up later).
 */
export default function CareerInteractive({
  roles,
  applyLabel,
  requirementsLabel,
}) {
  return (
    <Stagger className="flex flex-col gap-5">
      {roles.map((role) => (
        <StaggerItem key={role.title}>
          <Card as="article" interactive className="flex flex-col p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div className="min-w-0">
                <h3 className="font-serif text-xl md:text-2xl text-brand-700">
                  {role.title}
                </h3>
                <p className="text-sm text-ink-500 mt-1">{role.type}</p>
                <p className="text-sm text-ink-500">{role.location}</p>
              </div>
              <Link
                href={`/contact?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                className="inline-flex items-center gap-1 self-start rounded-md border border-brand-700 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-700 hover:text-white transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {applyLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-ink-700 text-sm leading-relaxed mb-4">
              {role.description}
            </p>
            <h4 className="text-[11px] font-medium text-brand-500 uppercase tracking-[0.2em] mb-2">
              {requirementsLabel}
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
              {role.requirements.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2 text-sm text-ink-700"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-brand-500 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  {req}
                </li>
              ))}
            </ul>
          </Card>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
