"use client";

/* Screen 2's role choice (marketing's walk § 6.1, screen 2): "I'm a" and three roles as tabs above the
 * rail. A tab swaps the four moments' lines and frames; Tonight is the same for every role. The first
 * role is what the page renders without scripts; another role's words reach the page only when it is
 * picked. The other roles live on /tour, one line away. */

import { useState } from "react";
import { DayRail, type Moment } from "./DayRail";

export type RoleDay = { id: string; label: string; moments: Moment[] };

export function RoleSwitch({ roles, switchLabel, tabsLabel, railLabel, more }: {
  roles: RoleDay[]; switchLabel: string; tabsLabel: string; railLabel: string; more: React.ReactNode;
}) {
  const [cur, setCur] = useState(0);
  return (
    <>
      <div className="ld-roles">
        <span className="ld-roles-k" id="ld-roles-k">{switchLabel}</span>
        <div className="ld-roles-tabs" role="group" aria-label={tabsLabel} aria-describedby="ld-roles-k">
          {roles.map((r, i) => (
            <button key={r.id} type="button" className={i === cur ? "on" : ""} aria-pressed={i === cur} onClick={() => setCur(i)}>{r.label}</button>
          ))}
        </div>
        <p className="ld-small ld-roles-more">{more}</p>
      </div>
      <DayRail key={roles[cur].id} moments={roles[cur].moments} label={railLabel} />
    </>
  );
}
