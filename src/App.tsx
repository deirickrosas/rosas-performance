import { useState } from "react";

const SERVICES = [
  { name: "Oil Change — Gas", price: "From $75 + oil & filter", note: "All makes & models" },
  { name: "Oil Change — Diesel", price: "From $95 + oil & filter", note: "Trucks & heavy duty" },
  { name: "Filter Replacement", price: "From $20 + filter", note: "Air & cabin filters" },
  { name: "Tire Rotation", price: "From $25", note: "All vehicles" },
  { name: "Multi-Point Inspection", price: "From $35", note: "Comprehensive checkup" },
  { name: "Trailer Maintenance", price: "Call for quote", note: "Lights, brakes, bearings & more" },
];

const TABS = ["Services", "Book Now"];

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function CalendarPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const today = new Date();
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [open, setOpen] = useState(false);

  const selected = value ? new Date(value + "T00:00:00") : null;

  const firstDay = new Date(view.year, view.month, 1).getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();

  const prevMonth = () => setView(v => {
    const d = new Date(v.year, v.month - 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const nextMonth = () => setView(v => {
    const d = new Date(v.year, v.month + 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  const pick = (day: number) => {
    const d = new Date(view.year, view.month, day);
    const str = d.toISOString().split("T")[0];
    onChange(str);
    setOpen(false);
  };

  const displayValue = selected
    ? `${MONTHS[selected.getMonth()]} ${selected.getDate()}, ${selected.getFullYear()}`
    : "Select a date";

  const isToday = (day: number) => {
    return today.getFullYear() === view.year && today.getMonth() === view.month && today.getDate() === day;
  };
  const isSelected = (day: number) => {
    return selected && selected.getFullYear() === view.year && selected.getMonth() === view.month && selected.getDate() === day;
  };
  const isPast = (day: number) => {
    const d = new Date(view.year, view.month, day);
    d.setHours(0,0,0,0);
    const t = new Date(); t.setHours(0,0,0,0);
    return d < t;
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div style={{ position: "relative" }}>
      <button type="button" onClick={() => setOpen(o => !o)}
        style={{ width: "100%", border: "1px solid #d1d5db", borderRadius: 4, padding: "0.65rem 0.9rem", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: value ? "#0d1b2a" : "#9ca3af", background: "#fff", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {displayValue}
        <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>📅</span>
      </button>

      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 100, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, boxShadow: "0 8px 24px rgba(13,27,42,0.12)", padding: "1rem", width: 280 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
            <button type="button" onClick={prevMonth} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "#1e3a5f", padding: "4px 8px" }}>‹</button>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem", color: "#0d1b2a" }}>{MONTHS[view.month]} {view.year}</span>
            <button type="button" onClick={nextMonth} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "#1e3a5f", padding: "4px 8px" }}>›</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 4 }}>
            {DAYS.map(d => (
              <div key={d} style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "#9ca3af", padding: "2px 0" }}>{d}</div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
            {cells.map((day, i) => (
              <div key={i}>
                {day ? (
                  <button type="button" onClick={() => !isPast(day) && pick(day)} disabled={isPast(day)}
                    style={{
                      width: "100%", aspectRatio: "1", border: "none", borderRadius: 6, cursor: isPast(day) ? "not-allowed" : "pointer",
                      background: isSelected(day) ? "#1e3a5f" : isToday(day) ? "#eef2f7" : "transparent",
                      color: isSelected(day) ? "#fff" : isPast(day) ? "#d1d5db" : "#0d1b2a",
                      fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: isToday(day) ? 500 : 400,
                    }}>
                    {day}
                  </button>
                ) : <div />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function RosasPerformance() {
  const [tab, setTab] = useState("Services");
  const [form, setForm] = useState({
    name: "", contact: "", year: "", make: "", model: "",
    service: "", date: "", time: "", notes: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.contact || !form.make || !form.service) return;
    setLoading(true);
    try {
      await fetch("https://formspree.io/f/xzdwajjj", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          Name: form.name,
          "Phone or Email": form.contact,
          Year: form.year,
          Make: form.make,
          Model: form.model,
          Service: form.service,
          "Preferred Date": form.date,
          "Preferred Time": form.time,
          Notes: form.notes,
        }),
      });
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fb", fontFamily: "'Georgia', serif", color: "#0d1b2a" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .tab-btn { cursor: pointer; border: none; background: none; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.6rem 1.4rem; border-radius: 2px; transition: all 0.2s; }
        .tab-active { background: #0d1b2a; color: #fff; }
        .tab-inactive { background: transparent; color: #7ea8c9; }
        .service-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 6px; padding: 1.4rem 1.6rem; display: flex; justify-content: space-between; align-items: flex-start; transition: box-shadow 0.2s; }
        .service-card:hover { box-shadow: 0 4px 20px rgba(13,27,42,0.08); }
        .input-field { width: 100%; border: 1px solid #d1d5db; border-radius: 4px; padding: 0.65rem 0.9rem; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: #0d1b2a; background: #fff; outline: none; transition: border-color 0.2s; }
        .input-field:focus { border-color: #1e3a5f; }
        .select-field { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 0.8rem center; }
        .submit-btn { background: #1e3a5f; color: #fff; border: none; border-radius: 4px; padding: 0.85rem 2rem; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; cursor: pointer; width: 100%; transition: background 0.2s; }
        .submit-btn:hover { background: #0d1b2a; }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        label { font-family: 'DM Sans', sans-serif; font-size: 0.78rem; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #6b7280; display: block; margin-bottom: 0.35rem; }
        .accent-line { width: 36px; height: 3px; background: #1e3a5f; margin-bottom: 1.2rem; }
      `}</style>

      <div style={{ background: "#0d1b2a", padding: "2.5rem 1.5rem 2rem", textAlign: "center" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#7ea8c9", marginBottom: "0.5rem" }}>Mobile Vehicle Service</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>Rosas Performance</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#7ea8c9", marginTop: "0.6rem" }}>We come to you — home, work, or job site</div>
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.8rem" }}>
          {TABS.map(t => (
            <button key={t} className={`tab-btn ${tab === t ? "tab-active" : "tab-inactive"}`}
              onClick={() => { setTab(t); setSubmitted(false); }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "540px", margin: "0 auto", padding: "2rem 1.2rem 4rem" }}>

        {tab === "Services" && (
          <div>
            <div className="accent-line" />
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.4rem" }}>Service Menu</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#6b7280", marginBottom: "1.8rem", lineHeight: 1.6 }}>
              All services performed at your location. Labor pricing listed — parts additional unless noted.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              {SERVICES.map(s => (
                <div key={s.name} className="service-card">
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.95rem", marginBottom: "0.2rem" }}>{s.name}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#9ca3af" }}>{s.note}</div>
                  </div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700, color: "#1e3a5f", whiteSpace: "nowrap", marginLeft: "1rem" }}>{s.price}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "2rem", background: "#eef2f7", borderRadius: "6px", padding: "1.2rem 1.4rem" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "#1e3a5f", marginBottom: "0.4rem" }}>All Makes & Models</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#4b5563", lineHeight: 1.6 }}>
                Gas, diesel, trucks, trailers — if it runs, we service it. Contact us for heavy equipment or fleet pricing.
              </div>
            </div>
            <button className="submit-btn" style={{ marginTop: "1.6rem" }} onClick={() => setTab("Book Now")}>Book a Service →</button>
          </div>
        )}

        {tab === "Book Now" && !submitted && (
          <div>
            <div className="accent-line" />
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.4rem" }}>Request a Service</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#6b7280", marginBottom: "1.8rem", lineHeight: 1.6 }}>
              Fill out the form and we'll reach out to confirm your appointment.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div>
                <label>Full Name *</label>
                <input className="input-field" name="name" placeholder="John Smith" value={form.name} onChange={handle} />
              </div>
              <div>
                <label>Phone or Email *</label>
                <input className="input-field" name="contact" placeholder="(555) 000-0000 or email@example.com" value={form.contact} onChange={handle} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.6rem" }}>
                <div>
                  <label>Year</label>
                  <input className="input-field" name="year" placeholder="2019" value={form.year} onChange={handle} />
                </div>
                <div>
                  <label>Make *</label>
                  <input className="input-field" name="make" placeholder="Ford" value={form.make} onChange={handle} />
                </div>
                <div>
                  <label>Model</label>
                  <input className="input-field" name="model" placeholder="F-250" value={form.model} onChange={handle} />
                </div>
              </div>
              <div>
                <label>Service Requested *</label>
                <select className="input-field select-field" name="service" value={form.service} onChange={handle}>
                  <option value="">Select a service...</option>
                  {SERVICES.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                  <option value="Other / Not Listed">Other / Not Listed</option>
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                <div>
                  <label>Preferred Date</label>
                  <CalendarPicker value={form.date} onChange={v => setForm(f => ({ ...f, date: v }))} />
                </div>
                <div>
                  <label>Preferred Time</label>
                  <select className="input-field select-field" name="time" value={form.time} onChange={handle}>
                    <option value="">Any time</option>
                    <option>Morning (8am–12pm)</option>
                    <option>Afternoon (12pm–5pm)</option>
                    <option>Evening (5pm–8pm)</option>
                  </select>
                </div>
              </div>
              <div>
                <label>Notes / Location</label>
                <textarea className="input-field" name="notes" rows={3} placeholder="Service address, gate codes, anything helpful..." value={form.notes} onChange={handle} style={{ resize: "vertical" }} />
              </div>
              <button className="submit-btn" onClick={submit} disabled={loading}>
                {loading ? "Submitting..." : "Submit Request"}
              </button>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#9ca3af", textAlign: "center" }}>
                * Required fields. We'll contact you within 24 hours to confirm.
              </p>
            </div>
          </div>
        )}

        {tab === "Book Now" && submitted && (
          <div style={{ textAlign: "center", paddingTop: "2rem" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✓</div>
            <div className="accent-line" style={{ margin: "0 auto 1.2rem" }} />
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.8rem" }}>Request Received</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#6b7280", lineHeight: 1.7, marginBottom: "2rem" }}>
              Thanks, {form.name.split(" ")[0]}! We'll reach out to {form.contact} within 24 hours to confirm your appointment.
            </p>
            <button className="submit-btn" style={{ maxWidth: "240px", margin: "0 auto", display: "block" }}
              onClick={() => { setSubmitted(false); setForm({ name:"",contact:"",year:"",make:"",model:"",service:"",date:"",time:"",notes:"" }); }}>
              Submit Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}