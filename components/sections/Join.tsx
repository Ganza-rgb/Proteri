"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { Field, Petals, PETAL, PETAL_COLORS } from "@/components/ui";
import { districts } from "@/lib/districts";
import { isPhone, sendLead, toMessage, type Channel } from "@/lib/lead";
import type { Dict } from "@/lib/i18n";

type Who = "farmer" | "coop";
type Unit = "ares" | "ha" | "plots";
type Data = { who: Who | ""; marsh: string; district: string; size: string; unit: Unit; name: string; coop: string; phone: string };

const empty: Data = { who: "", marsh: "", district: "", size: "", unit: "ares", name: "", coop: "", phone: "" };
const STEPS = 4;

const partial = (n: number) => PETAL_COLORS.map((c, i) => (i < n ? c : "#e5e5ea"));

export default function Join({ t }: { t: Dict["join"] }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"next" | "back">("next");
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [done, setDone] = useState(false);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const bind = (k: "marsh" | "size" | "name" | "coop" | "phone") => ({
    value: data[k],
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    error: errors[k],
  });

  function validate(s: number) {
    const e: typeof errors = {};
    if (s === 1) {
      if (!data.marsh.trim()) e.marsh = t.errors.required;
      if (!data.district) e.district = t.errors.required;
    }
    if (s === 2) {
      if (!data.name.trim()) e.name = t.errors.required;
      if (!isPhone(data.phone)) e.phone = t.errors.phone;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const go = (to: number) => {
    setDir(to > step ? "next" : "back");
    setStep(to);
  };
  const next = (e?: FormEvent) => {
    e?.preventDefault();
    if (validate(step)) go(step + 1);
  };
  const pick = (who: Who) => {
    set("who", who);
    set("unit", who === "coop" ? "ha" : "ares");
    setDir("next");
    setTimeout(() => setStep(1), 260);
  };

  const whoLabel = data.who === "coop" ? t.who.coop.t : t.who.farmer.t;
  const sizeLabel = data.size ? `${data.size} ${t.field.sizeUnit[data.unit]}` : "";
  const rows: [string, string][] = [
    [t.message.who, whoLabel],
    [t.message.name, data.name],
    ...(data.who === "coop" ? [[t.message.coop, data.coop] as [string, string]] : []),
    [t.message.phone, data.phone],
    [t.message.marsh, data.marsh],
    [t.message.district, data.district],
    [t.message.size, sizeLabel],
  ];

  const send = (channel: Channel) => {
    sendLead(toMessage(t.message.intro, rows), channel, t.subject);
    setDone(true);
  };

  if (done) {
    return (
      <div className="join__card">
        <div className="done">
          <svg className="done__burst" viewBox="-100 -100 200 200" aria-hidden="true">
            {PETAL_COLORS.map((c, i) => (
              <g key={i} transform={`rotate(${i * 45})`}>
                <path d={PETAL} fill={c} style={{ "--i": i } as CSSProperties} />
              </g>
            ))}
          </svg>
          <h2>{t.done.title}</h2>
          <p>{t.done.text}</p>
          <button
            className="btn btn--ghost"
            style={{ marginTop: 12 }}
            onClick={() => {
              setData(empty);
              setStep(0);
              setDone(false);
            }}
          >
            {t.done.again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="join__card">
      <div className="join__progress">
        <span>
          {t.step} {step + 1} {t.of} {STEPS}
        </span>
        <span className="join__bars" aria-hidden="true">
          {Array.from({ length: STEPS }, (_, i) => (
            <i key={i} data-on={i <= step || undefined} />
          ))}
        </span>
      </div>

      {step === 0 && (
        <div className="join__step" key="s0" data-dir={dir}>
          <h2>{t.who.title}</h2>
          <div className="choice">
            {(["farmer", "coop"] as const).map((w) => (
              <button key={w} type="button" aria-pressed={data.who === w} onClick={() => pick(w)}>
                <svg viewBox="-100 -100 200 200" aria-hidden="true">
                  <Petals colors={partial(w === "coop" ? 8 : 2)} />
                </svg>
                <b>{t.who[w].t}</b>
                <span>{t.who[w].p}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <form className="join__step" key="s1" data-dir={dir} onSubmit={next} noValidate>
          <h2>{t.field.title}</h2>
          <Field id="j-marsh" label={t.field.marsh} autoFocus {...bind("marsh")} />
          <div className="field" data-error={!!errors.district}>
            <select id="j-district" value={data.district} onChange={(e) => set("district", e.target.value)} aria-invalid={!!errors.district || undefined}>
              <option value="" disabled>
                {t.field.districtPick}
              </option>
              {Object.entries(districts).map(([prov, list]) => (
                <optgroup key={prov} label={prov}>
                  {list.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <label htmlFor="j-district">{t.field.district}</label>
            {errors.district && <span className="field__err">{errors.district}</span>}
          </div>
          <div className="size-row">
            <Field id="j-size" label={t.field.size} inputMode="decimal" {...bind("size")} />
            <div className="seg" role="group" aria-label={t.field.size}>
              {(["ares", "ha", "plots"] as const).map((u) => (
                <button key={u} type="button" aria-pressed={data.unit === u} onClick={() => set("unit", u)}>
                  {t.field.sizeUnit[u]}
                </button>
              ))}
            </div>
          </div>
          <Nav t={t} onBack={() => go(0)} />
        </form>
      )}

      {step === 2 && (
        <form className="join__step" key="s2" data-dir={dir} onSubmit={next} noValidate>
          <h2>{t.you.title}</h2>
          <Field id="j-name" label={t.you.name} autoComplete="name" autoFocus {...bind("name")} />
          {data.who === "coop" && <Field id="j-coop" label={t.you.coop} {...bind("coop")} />}
          <Field id="j-phone" label={t.you.phone} type="tel" inputMode="tel" autoComplete="tel" {...bind("phone")} />
          <Nav t={t} onBack={() => go(1)} />
        </form>
      )}

      {step === 3 && (
        <div className="join__step" key="s3" data-dir={dir}>
          <h2>{t.review.title}</h2>
          <p style={{ color: "var(--mute)", marginTop: -4 }}>{t.review.lead}</p>
          <dl className="summary">
            {rows
              .filter(([, v]) => v.trim())
              .map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
          </dl>
          <div className="join__send">
            <button className="btn" onClick={() => send("whatsapp")}>
              {t.review.whatsapp}
            </button>
            <button className="btn btn--ghost" onClick={() => send("email")}>
              {t.review.email}
            </button>
          </div>
          <div className="join__nav">
            <button type="button" className="join__back" onClick={() => go(2)}>
              ‹ {t.back}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Nav({ t, onBack }: { t: Dict["join"]; onBack: () => void }) {
  return (
    <div className="join__nav">
      <button type="button" className="join__back" onClick={onBack}>
        ‹ {t.back}
      </button>
      <button type="submit" className="btn">
        {t.next}
      </button>
    </div>
  );
}
