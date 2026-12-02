import { propertyPath, propertySlug } from "../seo/config";
import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "motion/react";
import {
  Building2,
  LayoutDashboard,
  Home,
  Heart,
  Calendar,
  MessageSquare,
  Settings,
  BarChart3,
  Bell,
  ShieldCheck,
  ClipboardList,
  Plus,
  ArrowUpRight,
  Check,
  Image,
} from "lucide-react";
import { useStore } from "../state/store";
import { neighbourhoods, photo, seedUnits as sampleSeed } from "../data/seed";
import { money } from "../features/search/filter";
import type { Building, RentalUnit, Status } from "../models";
import PropertyCard from "../components/PropertyCard";
import { Button, Modal } from "../components/ui";
import SeoWorkbench from "../seo/SeoWorkbench";
import { setAnalyticsConsent } from "../services/telemetry";
const statuses: Status[] = [
  "Available",
  "Occupied",
  "Reserved",
  "Upcoming vacancy",
  "Unconfirmed",
];
const menus = {
  landlord: [
    "Overview",
    "Buildings",
    "Rental units",
    "Vacancies",
    "Property listings",
    "Media management",
    "Viewing requests",
    "Tenant enquiries",
    "Analytics",
    "Notifications",
    "Settings",
  ],
  tenant: [
    "Overview",
    "Saved properties",
    "Recently viewed",
    "Viewing appointments",
    "Property enquiries",
    "Saved searches",
    "Notification preferences",
    "Account settings",
  ],
  admin: [
    "Overview",
    "Landlord management",
    "Property management",
    "Listing moderation",
    "Verification requests",
    "Reported listings",
    "Neighbourhood management",
    "Platform analytics",
    "SEO & content",
    "Audit log",
    "Settings",
  ],
};
export default function Portal({
  role,
}: {
  role: "landlord" | "tenant" | "admin";
}) {
  const state = useStore();
  const [tab, setTab] = useState("Overview");
  const [edit, setEdit] = useState<RentalUnit | null>(null);
  const [building, setBuilding] = useState<Building | null>(null);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(false);
  const [report, setReport] = useState(false);
  const [analyticsConsent, setConsent] = useState(
    () =>
      typeof localStorage !== "undefined" &&
      localStorage.getItem("vashaspace-analytics-consent") === "granted",
  );
  const units = useMemo(
    () =>
      state.units
        .filter((u) =>
          `${u.title} ${u.neighbourhood}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((a, b) => (sort ? a.rent - b.rent : 0)),
    [state.units, search, sort],
  );
  const available = state.units.filter(
    (u) => u.availability.status === "Available",
  ).length;
  const columns = useMemo(
    () => [{ accessorKey: "rent", header: "Monthly rent" }],
    [],
  );
  const sorting = useMemo(
    () => (sort ? [{ id: "rent", desc: false }] : []),
    [sort],
  );
  const inventoryTable = useReactTable({
    data: units,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
    autoResetPageIndex: false,
  });
  const occupied = state.units.filter(
    (u) => u.availability.status === "Occupied",
  ).length;
  const change = (u: RentalUnit, status: Status) =>
    state.updateUnit({
      ...u,
      availability: {
        ...u.availability,
        status,
        confirmedAt: new Date().toISOString(),
        history: [
          ...u.availability.history,
          { status: u.availability.status, at: new Date().toISOString() },
        ],
      },
    });
  const addUnit = () =>
    setEdit({
      ...(state.units[0] || sampleSeed[0]),
      slug: undefined,
      id: crypto.randomUUID(),
      title: "New sample space",
      media: [
        {
          id: crypto.randomUUID(),
          url: photo(0),
          alt: "Illustrative reference interior",
          attribution: "Unsplash",
          type: "image",
        },
      ],
      availability: {
        ...(state.units[0] || sampleSeed[0]).availability,
        status: "Unconfirmed",
        history: [],
      },
    });
  const appointmentPanel = () => (
    <div className="panel">
      <h2>Viewing {role === "tenant" ? "appointments" : "requests"}</h2>
      {!state.appointments.length ? (
        <Empty text="Your next viewing starts with a space you love." />
      ) : (
        state.appointments.map((a) => (
          <div className="list-row" key={a.id}>
            <div>
              <strong>
                {state.units.find((u) => u.id === a.unitId)?.title}
              </strong>
              <p>
                {a.name} · {a.date} · {a.status}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() =>
                state.updateAppointment(
                  a.id,
                  role === "tenant" ? "Cancelled" : "Confirmed",
                )
              }
            >
              {role === "tenant" ? "Cancel" : "Confirm"}
            </Button>
          </div>
        ))
      )}
    </div>
  );
  const enquiries = () => (
    <div className="panel">
      <h2>Property enquiries</h2>
      {state.enquiries.length ? (
        state.enquiries.map((e) => (
          <div className="list-row" key={e.id}>
            <div>
              <strong>
                {state.units.find((u) => u.id === e.unitId)?.title}
              </strong>
              <p>{e.message}</p>
              <small>Local sample · Not sent</small>
            </div>
          </div>
        ))
      ) : (
        <Empty text="No sample enquiries yet." />
      )}
    </div>
  );
  const chart = () => (
    <div className="panel">
      <span className="eyebrow">CURRENT INVENTORY</span>
      <h2>Availability at a glance.</h2>
      <p className="muted">
        Live counts from the local sample inventory, grouped by neighbourhood.
      </p>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart
          data={neighbourhoods.slice(0, 7).map((n) => ({
            name: n.name,
            available: state.units.filter(
              (u) =>
                u.neighbourhood === n.name &&
                u.availability.status === "Available",
            ).length,
            occupied: state.units.filter(
              (u) =>
                u.neighbourhood === n.name &&
                u.availability.status === "Occupied",
            ).length,
          }))}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="available"
            stroke="#315e49"
            fill="#dbe7db"
          />
          <Area
            type="monotone"
            dataKey="occupied"
            stroke="#ae8d61"
            fill="#eee4d5"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
  const inventory = () => (
    <div className="panel">
      <div className="panel-heading">
        <h2>{tab}</h2>
        <Button onClick={addUnit}>
          <Plus size={15} /> Add rental unit
        </Button>
      </div>
      <div className="table-tools">
        <input
          aria-label="Search inventory"
          placeholder="Search inventory…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="outline" onClick={() => setSort(!sort)}>
          Sort by rent {sort ? "↑" : "↕"}
        </Button>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Sample rental unit</th>
              <th>Neighbourhood</th>
              <th>Monthly rent</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventoryTable
              .getRowModel()
              .rows.map((row) => row.original)
              .filter(
                (u) =>
                  tab !== "Vacancies" || u.availability.status !== "Occupied",
              )
              .map((u) => (
                <tr key={u.id}>
                  <td>
                    <Link to={propertyPath(u)}>
                      <strong>{u.title}</strong>
                    </Link>
                    <small>
                      {u.id.slice(0, 12)} · {u.beds} beds
                    </small>
                  </td>
                  <td>{u.neighbourhood}</td>
                  <td>KSh {money(u.rent)}</td>
                  <td>
                    <select
                      aria-label={`Status ${u.id}`}
                      value={u.availability.status}
                      onChange={(e) => change(u, e.target.value as Status)}
                    >
                      {statuses.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="text-link" onClick={() => setEdit(u)}>
                      Edit <ArrowUpRight size={13} />
                    </button>
                    <button
                      className="text-link"
                      style={{ marginLeft: 12 }}
                      aria-label={`Reconfirm ${u.id}`}
                      onClick={() => {
                        change(u, u.availability.status);
                        setNotice("Sample availability reconfirmed.");
                      }}
                    >
                      Reconfirm
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  const settings = () => (
    <div className="panel settings-panel">
      <h2>{tab}</h2>
      <p className="muted">
        Local preferences only. No authentication or real account is configured.
      </p>
      <label className="switch-row">
        Optional analytics consent
        <input
          type="checkbox"
          checked={analyticsConsent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setAnalyticsConsent(e.target.checked);
          }}
        />
      </label>
      <p className="muted">
        Analytics stays off without a configured measurement ID and your
        consent. Local sample enquiries are never counted as real leads.
      </p>
      <label className="switch-row">
        Prototype notifications
        <input
          type="checkbox"
          checked={state.notifications}
          onChange={(e) => state.setNotifications(e.target.checked)}
        />
      </label>
      {role !== "tenant" && (
        <label className="stack-form">
          Reconfirmation window (days)
          <input
            aria-label="Reconfirmation policy"
            type="number"
            min="1"
            max="30"
            value={state.reconfirmDays}
            onChange={(e) =>
              state.setPolicy(Math.max(1, Math.min(30, Number(e.target.value))))
            }
          />
        </label>
      )}
      <div className="availability-box">
        <ShieldCheck />
        <p>
          Future accounts require Supabase Auth and enforced row-level security.
          Switching between these prototype portals grants no real privileges.
        </p>
      </div>
    </div>
  );
  function content() {
    if (tab === "SEO & content") return <SeoWorkbench />;
    if (tab === "Overview")
      return (
        <>
          <div className="stat-grid">
            {(role === "tenant"
              ? [
                  ["Saved spaces", state.saved.length],
                  ["Viewed spaces", state.viewed.length],
                  ["Viewings", state.appointments.length],
                  ["Saved searches", state.searches.length],
                ]
              : [
                  ["Rental units", state.units.length],
                  ["Available spaces", available],
                  ["Occupied units", occupied],
                  [
                    "Occupancy",
                    `${Math.round((occupied / state.units.length) * 100)}%`,
                  ],
                ]
            ).map(([t, v]) => (
              <div className="stat" key={t}>
                <span>{t}</span>
                <strong>{v}</strong>
                <small>Local prototype inventory</small>
              </div>
            ))}
          </div>
          {role === "tenant" ? (
            <>
              <h2>Your next chapter, on your terms.</h2>
              <div className="property-grid">
                {state.units
                  .filter((u) => state.saved.includes(u.id))
                  .slice(0, 3)
                  .map((u) => (
                    <PropertyCard unit={u} key={u.id} />
                  ))}
              </div>
              {!state.saved.length && (
                <Empty text="Save a few favourites and make yourself at home." />
              )}
              {appointmentPanel()}
            </>
          ) : (
            <>
              {chart()}
              <div className="panel">
                <h2>A little attention goes a long way.</h2>
                <p>
                  {
                    state.units.filter(
                      (u) =>
                        Date.now() -
                          new Date(u.availability.confirmedAt).getTime() >
                        state.reconfirmDays * 86400000,
                    ).length
                  }{" "}
                  sample units need their availability reconfirmed.
                </p>
                <Button variant="outline" onClick={() => setTab("Vacancies")}>
                  Review vacancies <ArrowUpRight size={15} />
                </Button>
              </div>
            </>
          )}
        </>
      );
    if (
      ["Settings", "Account settings", "Notification preferences"].includes(tab)
    )
      return settings();
    if (tab.includes("Viewing")) return appointmentPanel();
    if (tab.includes("enquiries")) return enquiries();
    if (["Saved properties", "Recently viewed"].includes(tab)) {
      const ids = tab === "Saved properties" ? state.saved : state.viewed;
      return (
        <div className="property-grid">
          {state.units
            .filter((u) => ids.includes(u.id))
            .map((u) => (
              <PropertyCard key={u.id} unit={u} />
            ))}
          {!ids.length && (
            <Empty text="Nothing here yet. Explore a few spaces to get started." />
          )}
        </div>
      );
    }
    if (tab === "Saved searches")
      return (
        <div className="panel">
          <h2>Searches worth coming back to.</h2>
          {state.searches.map((s) => (
            <div className="list-row" key={s.id}>
              <strong>{s.name}</strong>
              <Link to={`/explore?search=${s.id}`}>Explore again ↗</Link>
              <button
                className="text-link"
                onClick={() =>
                  useStore.setState({
                    searches: state.searches.filter((v) => v.id !== s.id),
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
          {!state.searches.length && (
            <Empty text="Save a search from the map to find it here." />
          )}
        </div>
      );
    if (tab === "Buildings")
      return (
        <div className="panel">
          <div className="panel-heading">
            <h2>Your buildings</h2>
            <Button
              onClick={() =>
                setBuilding({
                  id: crypto.randomUUID(),
                  name: "",
                  neighbourhood: "Naivasha Town",
                  landlordId: "demo-landlord",
                })
              }
            >
              <Plus size={15} /> Add building
            </Button>
          </div>
          {state.buildings.map((b) => (
            <div className="list-row" key={b.id}>
              <Building2 size={20} />
              <div>
                <strong>{b.name}</strong>
                <p>
                  {b.neighbourhood} ·{" "}
                  {state.units.filter((u) => u.buildingId === b.id).length}{" "}
                  units
                </p>
              </div>
              <button className="text-link" onClick={() => setBuilding(b)}>
                Edit
              </button>
            </div>
          ))}
        </div>
      );
    if (tab === "Analytics" || tab === "Platform analytics")
      return (
        <>
          {chart()}
          <div className="panel">
            <h2>Availability history</h2>
            <p className="muted">
              Real activity recorded during this prototype session. Historical
              traffic and performance metrics are not fabricated.
            </p>
            {state.audit.length ? (
              state.audit.slice(0, 10).map((a) => (
                <p key={a.id}>
                  {a.action} · {new Date(a.at).toLocaleString()}
                </p>
              ))
            ) : (
              <Empty text="Update a vacancy to begin recording availability activity." />
            )}
          </div>
        </>
      );
    if (tab === "Media management")
      return (
        <div className="panel">
          <h2>Listing media</h2>
          <p className="muted">
            Reference photography only. Edit a unit to change its image URL.
            Future uploads require Supabase Storage and media validation.
          </p>
          <div className="media-grid">
            {state.units.slice(0, 8).map((u) => (
              <button key={u.id} onClick={() => setEdit(u)}>
                <img src={u.media[0].url} alt={u.media[0].alt} />
                <span>{u.neighbourhood} · Edit</span>
              </button>
            ))}
          </div>
        </div>
      );
    if (tab === "Notifications")
      return (
        <div className="panel">
          <h2>Keeping you in the loop.</h2>
          <p>
            Availability confirmation expires after {state.reconfirmDays} days.
          </p>
          {state.appointments
            .filter((a) => a.status === "Requested")
            .map((a) => (
              <p key={a.id}>New sample viewing request from {a.name}.</p>
            ))}
          <p className="muted">
            Notifications are local. No email or SMS is sent.
          </p>
        </div>
      );
    if (tab === "Audit log")
      return (
        <div className="panel">
          <h2>Prototype audit log</h2>
          {state.audit.map((a) => (
            <div className="list-row" key={a.id}>
              <span>{a.action}</span>
              <small>{new Date(a.at).toLocaleString()}</small>
            </div>
          ))}
          {!state.audit.length && <Empty text="No recorded changes yet." />}
        </div>
      );
    if (tab === "Neighbourhood management")
      return (
        <div className="panel">
          <h2>Naivasha neighbourhoods</h2>
          <p className="muted">
            Illustrative area centres. Verify boundaries against authoritative
            sources before launch.
          </p>
          {neighbourhoods.map((n) => (
            <div className="list-row" key={n.name}>
              <strong>{n.name}</strong>
              <span>{n.coordinates.join(", ")} · Approximate</span>
            </div>
          ))}
        </div>
      );
    if (tab === "Landlord management")
      return (
        <div className="panel">
          <h2>Sample landlord</h2>
          <div className="list-row">
            <span>Demo landlord · {state.buildings.length} buildings</span>
            <span className="availability">Prototype profile</span>
          </div>
          <p className="muted">
            No real user identities, invitations or access grants are managed
            here.
          </p>
        </div>
      );
    if (tab === "Reported listings")
      return (
        <div className="panel">
          <h2>Reported listings</h2>
          <Empty text="No actual reports exist in this local demonstration." />
          <Button variant="outline" onClick={() => setReport(!report)}>
            {report ? "Dismiss sample report" : "Preview a sample report"}
          </Button>
          {report && (
            <div className="availability-box">
              Sample report: availability needs reconfirmation. Review the unit
              in Property management.
            </div>
          )}
        </div>
      );
    if (tab === "Verification requests" || tab === "Listing moderation")
      return (
        <div className="panel">
          <h2>{tab}</h2>
          <p className="muted">
            Prototype decisions update sample flags only; they do not verify a
            real listing.
          </p>
          {state.units
            .filter((u) => !u.availability.verified)
            .map((u) => (
              <div className="list-row" key={u.id}>
                <strong>
                  {u.title} · {u.neighbourhood}
                </strong>
                <Button
                  variant="outline"
                  onClick={() => {
                    state.updateUnit({
                      ...u,
                      availability: { ...u.availability, verified: true },
                    });
                    setNotice("Sample verification flag updated.");
                  }}
                >
                  <Check size={15} /> Approve sample
                </Button>
              </div>
            ))}
        </div>
      );
    return inventory();
  }
  return (
    <main className="portal">
      <aside className="portal-sidebar">
        <span className="small-label">{role.toUpperCase()} WORKSPACE</span>
        <div className="portal-user">
          <span className="avatar">{role === "tenant" ? "J" : "V"}</span>
          <div>
            <strong>
              {role === "tenant" ? "Your next chapter" : "VashaSpace studio"}
            </strong>
            <small>Local demo profile</small>
          </div>
        </div>
        <nav>
          {menus[role].map((m, i) => {
            const Icon = [
              LayoutDashboard,
              Building2,
              Home,
              Calendar,
              ClipboardList,
              Image,
              Heart,
              MessageSquare,
              BarChart3,
              Bell,
              Settings,
            ][i % 11];
            return (
              <button
                className={tab === m ? "active" : ""}
                onClick={() => setTab(m)}
                key={m}
              >
                <Icon size={17} />
                {m}
              </button>
            );
          })}
        </nav>
        <div className="portal-switch">
          <span>Explore prototype roles</span>
          <Link to="/tenant" onClick={() => setTab("Overview")}>
            Tenant ↗
          </Link>
          <Link to="/landlord" onClick={() => setTab("Overview")}>
            Landlord ↗
          </Link>
          <Link to="/admin" onClick={() => setTab("Overview")}>
            Administration ↗
          </Link>
        </div>
      </aside>
      <section className="portal-main">
        <div className="prototype-banner">
          <ShieldCheck size={15} /> Local prototype · No secure authentication ·
          Changes stay on this device
        </div>
        <div className="portal-title">
          <div>
            <span className="eyebrow">
              A LITTLE CLARITY. A LOT OF POSSIBILITY.
            </span>
            <h1>{tab === "Overview" ? "Welcome to your space." : tab}</h1>
          </div>
          <Link to="/explore" className="button outline">
            Explore the map <ArrowUpRight size={16} />
          </Link>
        </div>
        {notice && (
          <p role="status" className="inline-notice">
            {notice}
          </p>
        )}
        <motion.div
          key={`${role}-${tab}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          {content()}
        </motion.div>
      </section>
      <Modal
        open={Boolean(edit || building)}
        onOpenChange={(v) => {
          if (!v) {
            setEdit(null);
            setBuilding(null);
          }
        }}
        title={
          building ? "A place for new beginnings." : "Make this space your own."
        }
      >
        {edit && (
          <form
            className="stack-form"
            onSubmit={(e) => {
              e.preventDefault();
              state.updateUnit({
                ...edit,
                slug: edit.slug || propertySlug(edit),
              });
              setEdit(null);
              setNotice("Sample unit saved. Public discovery is updated.");
            }}
          >
            <label>
              Listing title
              <input
                required
                value={edit.title}
                onChange={(e) => setEdit({ ...edit, title: e.target.value })}
              />
            </label>
            <div className="filter-form">
              <label>
                Property type
                <select
                  value={edit.type}
                  onChange={(e) => setEdit({ ...edit, type: e.target.value })}
                >
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Studio</option>
                </select>
              </label>
              <label>
                Bathrooms
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={edit.baths}
                  onChange={(e) =>
                    setEdit({ ...edit, baths: Number(e.target.value) })
                  }
                />
              </label>
              <label>
                Available from
                <input
                  required
                  type="date"
                  value={edit.availability.availableFrom}
                  onChange={(e) =>
                    setEdit({
                      ...edit,
                      availability: {
                        ...edit.availability,
                        availableFrom: e.target.value,
                      },
                    })
                  }
                />
              </label>
              <label>
                Deposit (KSh)
                <input
                  required
                  type="number"
                  min="0"
                  value={edit.deposit}
                  onChange={(e) =>
                    setEdit({ ...edit, deposit: Number(e.target.value) })
                  }
                />
              </label>
              <label>
                Monthly rent (KSh)
                <input
                  required
                  type="number"
                  min="1"
                  value={edit.rent}
                  onChange={(e) =>
                    setEdit({
                      ...edit,
                      rent: Number(e.target.value),
                    })
                  }
                />
              </label>
              <label>
                Building
                <select
                  value={edit.buildingId}
                  onChange={(e) => {
                    const b = state.buildings.find(
                      (b) => b.id === e.target.value,
                    )!;
                    const n = neighbourhoods.find(
                      (n) => n.name === b.neighbourhood,
                    )!;
                    setEdit({
                      ...edit,
                      buildingId: b.id,
                      neighbourhood: b.neighbourhood,
                      coordinates: n.coordinates,
                    });
                  }}
                >
                  {state.buildings.map((b) => (
                    <option value={b.id} key={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Bedrooms
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={edit.beds}
                  onChange={(e) =>
                    setEdit({ ...edit, beds: Number(e.target.value) })
                  }
                />
              </label>
              <label>
                Status
                <select
                  value={edit.availability.status}
                  onChange={(e) =>
                    setEdit({
                      ...edit,
                      availability: {
                        ...edit.availability,
                        status: e.target.value as Status,
                        confirmedAt: new Date().toISOString(),
                      },
                    })
                  }
                >
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Reference image URL
              <input
                type="text"
                pattern="https://.+|/.+"
                value={edit.media[0].url}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    media: [
                      { ...edit.media[0], url: e.target.value },
                      ...edit.media.slice(1),
                    ],
                  })
                }
              />
            </label>
            <div className="amenity-options">
              {[
                "Parking",
                "Water",
                "Internet",
                "Security",
                "Furnished",
                "Pet-friendly",
              ].map((a) => (
                <label key={a}>
                  <input
                    type="checkbox"
                    checked={edit.amenities.includes(a as never)}
                    onChange={() =>
                      setEdit({
                        ...edit,
                        amenities: edit.amenities.includes(a as never)
                          ? edit.amenities.filter((v) => v !== a)
                          : [...edit.amenities, a as never],
                      })
                    }
                  />
                  {a}
                </label>
              ))}
            </div>
            <Button>Save sample unit</Button>
          </form>
        )}
        {building && (
          <form
            className="stack-form"
            onSubmit={(e) => {
              e.preventDefault();
              const existing = state.buildings.some(
                (b) => b.id === building.id,
              );
              if (existing)
                useStore.setState({
                  buildings: state.buildings.map((b) =>
                    b.id === building.id ? building : b,
                  ),
                });
              else state.addBuilding(building);
              setBuilding(null);
            }}
          >
            <label>
              Building name
              <input
                required
                value={building.name}
                onChange={(e) =>
                  setBuilding({ ...building, name: e.target.value })
                }
              />
            </label>
            <label>
              Neighbourhood
              <select
                value={building.neighbourhood}
                onChange={(e) =>
                  setBuilding({ ...building, neighbourhood: e.target.value })
                }
              >
                {neighbourhoods.map((n) => (
                  <option key={n.name}>{n.name}</option>
                ))}
              </select>
            </label>
            <Button>Save building</Button>
          </form>
        )}
      </Modal>
    </main>
  );
}
function Empty({ text }: { text: string }) {
  return (
    <div className="empty-state">
      <Home size={27} />
      <p>{text}</p>
      <Link className="text-link" to="/explore">
        Find your next space <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}
