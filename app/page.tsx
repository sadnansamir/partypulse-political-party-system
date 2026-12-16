"use client";

import React, { useState, useEffect } from "react";
import {
  Users,
  ShieldCheck,
  MapPin,
  FileText,
  CheckCircle2,
  Clock,
  BarChart3,
  PlusCircle,
  Camera,
  LogOut,
  Send,
  UserCheck,
  Building2,
  AlertCircle,
  Award,
  Layers,
} from "lucide-react";

type Role = "Member" | "Ward Authority" | "Admin" | "Super Admin";

type Status =
  | "Submitted"
  | "Assigned to Ward"
  | "In Progress"
  | "Evidence Submitted"
  | "Resolved";

interface PartyReport {
  id: string;
  title: string;
  category: "Rally / Campaign" | "Ward Issue" | "Voter Outreach" | "Relief Work";
  ward: string;
  location: string;
  lat: string;
  lng: string;
  description: string;
  photoUrl: string;
  submittedBy: string;
  assignedUnit: string;
  status: Status;
  progressNote: string;
  evidenceUrl: string;
  createdAt: string;
}

interface PartyMember {
  id: string;
  name: string;
  ward: string;
  role: Role;
  phone: string;
  status: "Active" | "Pending";
}

const INITIAL_REPORTS: PartyReport[] = [
  {
    id: "RPT-101",
    title: "Ward 12 Community Townhall & Voter Outreach",
    category: "Voter Outreach",
    ward: "Ward 12 (Sutrapur)",
    location: "Dhupkhola Field, Sutrapur, Dhaka",
    lat: "23.7073",
    lng: "90.4155",
    description:
      "Organized door-to-door voter awareness and collected 140 local citizen feedback forms.",
    photoUrl:
      "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80",
    submittedBy: "Tanvir Ahmed (Member)",
    assignedUnit: "Sutrapur Ward-12 Committee",
    status: "Resolved",
    progressNote: "Completed townhall with 250+ local attendees.",
    evidenceUrl:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=800&q=80",
    createdAt: "2026-12-15",
  },
  {
    id: "RPT-102",
    title: "Winter Blanket Distribution & Volunteer Camp",
    category: "Relief Work",
    ward: "Ward 08 (Kotwali)",
    location: "Sadarghat Terminal Road, Dhaka",
    lat: "23.7058",
    lng: "90.4086",
    description:
      "Urgent relief camp needed for 300 low-income families near river terminal.",
    photoUrl:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    submittedBy: "Nusrat Jahan (Member)",
    assignedUnit: "Kotwali Ward-08 Unit",
    status: "In Progress",
    progressNote: "Volunteer team deployed; 60% distribution finished.",
    evidenceUrl: "",
    createdAt: "2026-12-16",
  },
  {
    id: "RPT-103",
    title: "Youth Wing Membership Drive & Booth Setup",
    category: "Rally / Campaign",
    ward: "Ward 15 (Wari)",
    location: "Rankin Street, Wari, Dhaka",
    lat: "23.7182",
    lng: "90.4191",
    description:
      "Requesting approval and banner logistics for weekend youth registration booth.",
    photoUrl:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
    submittedBy: "Rafiqul Islam (Member)",
    assignedUnit: "Unassigned",
    status: "Submitted",
    progressNote: "Waiting for Admin review and Ward assignment.",
    evidenceUrl: "",
    createdAt: "2026-12-17",
  },
];

const INITIAL_MEMBERS: PartyMember[] = [
  {
    id: "MEM-01",
    name: "Tanvir Ahmed",
    ward: "Ward 12 (Sutrapur)",
    role: "Member",
    phone: "01711-223344",
    status: "Active",
  },
  {
    id: "MEM-02",
    name: "Kamrul Hasan",
    ward: "Ward 12 (Sutrapur)",
    role: "Ward Authority",
    phone: "01819-556677",
    status: "Active",
  },
  {
    id: "MEM-03",
    name: "Farhana Yasmin",
    ward: "Central Office",
    role: "Admin",
    phone: "01912-889900",
    status: "Active",
  },
  {
    id: "MEM-04",
    name: "Mahmudul Karim",
    ward: "Central Command",
    role: "Super Admin",
    phone: "01611-001122",
    status: "Active",
  },
];

export default function PoliticalPartySystem() {
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "submit" | "workflow" | "members"
  >("dashboard");

  const [reports, setReports] = useState<PartyReport[]>(INITIAL_REPORTS);
  const [members, setMembers] = useState<PartyMember[]>(INITIAL_MEMBERS);

  // Form states for new report
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<PartyReport["category"]>("Voter Outreach");
  const [ward, setWard] = useState("Ward 12 (Sutrapur)");
  const [location, setLocation] = useState("");
  const [lat, setLat] = useState("23.7104");
  const [lng, setLng] = useState("90.4074");
  const [description, setDescription] = useState("");
  const [photoPreview, setPhotoPreview] = useState(
    "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=800&q=80"
  );

  // New Member form (Super Admin)
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberWard, setNewMemberWard] = useState("Ward 12 (Sutrapur)");
  const [newMemberRole, setNewMemberRole] = useState<Role>("Member");
  const [newMemberPhone, setNewMemberPhone] = useState("");

  // Load saved data from localStorage
  useEffect(() => {
    const savedReports = localStorage.getItem("party_reports_v1");
    const savedMembers = localStorage.getItem("party_members_v1");
    if (savedReports) setReports(JSON.parse(savedReports));
    if (savedMembers) setMembers(JSON.parse(savedMembers));
  }, []);

  const saveReports = (updated: PartyReport[]) => {
    setReports(updated);
    localStorage.setItem("party_reports_v1", JSON.stringify(updated));
  };

  const saveMembers = (updated: PartyMember[]) => {
    setMembers(updated);
    localStorage.setItem("party_members_v1", JSON.stringify(updated));
  };

  // Handle Photo Upload locally
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Step 1: Member submits report
  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !description) return;

    const newReport: PartyReport = {
      id: `RPT-${100 + reports.length + 1}`,
      title,
      category,
      ward,
      location,
      lat,
      lng,
      description,
      photoUrl: photoPreview,
      submittedBy: `${currentRole} User`,
      assignedUnit: "Unassigned",
      status: "Submitted",
      progressNote: "Report submitted. Awaiting Admin triage.",
      evidenceUrl: "",
      createdAt: new Date().toISOString().split("T")[0],
    };

    saveReports([newReport, ...reports]);
    setTitle("");
    setLocation("");
    setDescription("");
    setActiveTab("workflow");
  };

  // Step 2: Admin assigns to Ward Authority
  const handleAssignWard = (id: string, unitName: string) => {
    const updated = reports.map((r) =>
      r.id === id
        ? {
            ...r,
            assignedUnit: unitName,
            status: "Assigned to Ward" as Status,
            progressNote: `Assigned to ${unitName} by Admin.`,
          }
        : r
    );
    saveReports(updated);
  };

  // Step 3: Ward Authority updates progress
  const handleUpdateProgress = (id: string, note: string) => {
    const updated = reports.map((r) =>
      r.id === id
        ? {
            ...r,
            status: "In Progress" as Status,
            progressNote: note || "Field team actively working on this task.",
          }
        : r
    );
    saveReports(updated);
  };

  // Step 4: Ward Authority submits evidence
  const handleSubmitEvidence = (id: string) => {
    const updated = reports.map((r) =>
      r.id === id
        ? {
            ...r,
            status: "Evidence Submitted" as Status,
            evidenceUrl:
              "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80",
            progressNote:
              "Field activity completed and visual proof uploaded for verification.",
          }
        : r
    );
    saveReports(updated);
  };

  // Step 5: Admin / Super Admin marks Resolved
  const handleMarkResolved = (id: string) => {
    const updated = reports.map((r) =>
      r.id === id
        ? {
            ...r,
            status: "Resolved" as Status,
            progressNote: "Verified and officially marked Resolved.",
          }
        : r
    );
    saveReports(updated);
  };

  // Super Admin adds new member/role
  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName || !newMemberPhone) return;
    const added: PartyMember = {
      id: `MEM-0${members.length + 1}`,
      name: newMemberName,
      ward: newMemberWard,
      role: newMemberRole,
      phone: newMemberPhone,
      status: "Active",
    };
    saveMembers([added, ...members]);
    setNewMemberName("");
    setNewMemberPhone("");
  };

  // Analytics counts
  const totalReports = reports.length;
  const resolvedCount = reports.filter((r) => r.status === "Resolved").length;
  const inProgressCount = reports.filter(
    (r) => r.status === "In Progress" || r.status === "Assigned to Ward"
  ).length;
  const pendingCount = reports.filter((r) => r.status === "Submitted").length;

  // LOGIN / ROLE SELECTION SCREEN
  if (!currentRole) {
    return (
      <div className="min-h-screen bg-[#0B1F44] text-white flex flex-col justify-center items-center p-6">
        <div className="max-w-4xl w-full bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden border-2 border-[#D4AF37]">
          <div className="bg-[#0B1F44] text-white p-8 text-center border-b-4 border-[#D4AF37]">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-3">
              <ShieldCheck className="w-4 h-4" /> Smart Grassroots Governance
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              PartyPulse — Political Party Management System
            </h1>
            <p className="text-slate-300 mt-2 max-w-2xl mx-auto text-sm">
              A unified platform for ward-level reporting, volunteer coordination,
              campaign tracking, and evidence-backed execution.
            </p>
          </div>

          <div className="p-8">
            <h2 className="text-lg font-bold text-center text-slate-800 mb-2">
              Select a User Role to Enter Dashboard
            </h2>
            <p className="text-xs text-center text-slate-500 mb-6">
              Four-role access model with structured 5-step reporting workflow
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(
                [
                  {
                    role: "Member",
                    desc: "Submit ward reports, rally requests, photos & map pin; track progress.",
                    badge: "Grassroots Volunteer",
                  },
                  {
                    role: "Ward Authority",
                    desc: "Execute assigned ward programs, post progress updates & upload evidence.",
                    badge: "Unit / Ward Leader",
                  },
                  {
                    role: "Admin",
                    desc: "Review incoming reports, assign to Ward Units & verify completion.",
                    badge: "Central Coordinator",
                  },
                  {
                    role: "Super Admin",
                    desc: "Full system control, manage party members, roles & ward analytics.",
                    badge: "High Command",
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.role}
                  onClick={() => setCurrentRole(item.role)}
                  className="text-left p-5 rounded-xl border-2 border-slate-200 hover:border-[#0B1F44] hover:bg-slate-50 transition-all group shadow-sm"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-bold text-[#0B1F44] group-hover:underline">
                      {item.role}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#0B1F44]/10 text-[#0B1F44]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* TOP NAVBAR */}
      <header className="bg-[#0B1F44] text-white border-b-4 border-[#D4AF37] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37] text-[#0B1F44] flex items-center justify-center font-extrabold text-xl">
              P
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">PartyPulse</h1>
              <p className="text-xs text-slate-300">
                Political Party Management System
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 ${
                activeTab === "dashboard"
                  ? "bg-[#D4AF37] text-[#0B1F44] font-bold"
                  : "hover:bg-white/10"
              }`}
            >
              <BarChart3 className="w-4 h-4" /> Dashboard
            </button>
            <button
              onClick={() => setActiveTab("submit")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 ${
                activeTab === "submit"
                  ? "bg-[#D4AF37] text-[#0B1F44] font-bold"
                  : "hover:bg-white/10"
              }`}
            >
              <PlusCircle className="w-4 h-4" /> Submit Activity
            </button>
            <button
              onClick={() => setActiveTab("workflow")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 ${
                activeTab === "workflow"
                  ? "bg-[#D4AF37] text-[#0B1F44] font-bold"
                  : "hover:bg-white/10"
              }`}
            >
              <Layers className="w-4 h-4" /> 5-Step Workflow ({reports.length})
            </button>
            <button
              onClick={() => setActiveTab("members")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 ${
                activeTab === "members"
                  ? "bg-[#D4AF37] text-[#0B1F44] font-bold"
                  : "hover:bg-white/10"
              }`}
            >
              <Users className="w-4 h-4" /> Members & Roles ({members.length})
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-white/15 px-3 py-1.5 rounded-full font-semibold border border-[#D4AF37]/50">
              Role: <strong className="text-[#D4AF37]">{currentRole}</strong>
            </span>
            <button
              onClick={() => setCurrentRole(null)}
              className="text-xs bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" /> Switch Role
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* TAB 1: DASHBOARD & ANALYTICS */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* 4 STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#0B1F44]">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Total Ward Reports
                </p>
                <p className="text-3xl font-extrabold text-[#0B1F44] mt-1">
                  {totalReports}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Across all Dhaka City wards
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-amber-500">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Pending Review
                </p>
                <p className="text-3xl font-extrabold text-amber-600 mt-1">
                  {pendingCount}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Awaiting Admin assignment
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-blue-600">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Active / In Progress
                </p>
                <p className="text-3xl font-extrabold text-blue-600 mt-1">
                  {inProgressCount}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Executed by Ward Authorities
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-emerald-600">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Resolved with Proof
                </p>
                <p className="text-3xl font-extrabold text-emerald-600 mt-1">
                  {resolvedCount}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Verified completion rate:{" "}
                  {totalReports
                    ? Math.round((resolvedCount / totalReports) * 100)
                    : 0}
                  %
                </p>
              </div>
            </div>

            {/* VISUAL BAR CHART & 5-STEP WORKFLOW BANNER */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
                <h2 className="font-bold text-lg text-[#0B1F44] mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#D4AF37]" /> Campaign &
                  Issue Analytics by Category
                </h2>
                <div className="space-y-4">
                  {(
                    [
                      "Voter Outreach",
                      "Relief Work",
                      "Rally / Campaign",
                      "Ward Issue",
                    ] as const
                  ).map((cat) => {
                    const count = reports.filter(
                      (r) => r.category === cat
                    ).length;
                    const pct = totalReports
                      ? Math.round((count / totalReports) * 100)
                      : 0;
                    return (
                      <div key={cat}>
                        <div className="flex justify-between text-sm font-semibold mb-1">
                          <span>{cat}</span>
                          <span>
                            {count} reports ({pct}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                          <div
                            className="bg-[#0B1F44] h-3 rounded-full transition-all"
                            style={{ width: `${Math.max(pct, 8)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#0B1F44] text-white p-6 rounded-xl shadow-sm border-2 border-[#D4AF37]">
                <h2 className="font-bold text-lg text-[#D4AF37] mb-3">
                  5-Step Execution Pipeline
                </h2>
                <ol className="space-y-2.5 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-[#0B1F44] font-bold flex items-center justify-center shrink-0 text-xs">
                      1
                    </span>
                    <span>
                      <strong>Member:</strong> Submits report with photo & GPS
                      pin.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-[#0B1F44] font-bold flex items-center justify-center shrink-0 text-xs">
                      2
                    </span>
                    <span>
                      <strong>Admin:</strong> Reviews & assigns to Ward Unit.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-[#0B1F44] font-bold flex items-center justify-center shrink-0 text-xs">
                      3
                    </span>
                    <span>
                      <strong>Ward Authority:</strong> Handles task & posts
                      updates.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-[#0B1F44] font-bold flex items-center justify-center shrink-0 text-xs">
                      4
                    </span>
                    <span>
                      <strong>Ward Authority:</strong> Uploads resolution proof.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-[#0B1F44] font-bold flex items-center justify-center shrink-0 text-xs">
                      5
                    </span>
                    <span>
                      <strong>Member / Admin:</strong> Tracks & verifies
                      outcome.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SUBMIT NEW REPORT / ACTIVITY */}
        {activeTab === "submit" && (
          <div className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-[#0B1F44] mb-1">
              Submit Ward Report / Party Activity
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Provide description, photo evidence, and map coordinates for
              central assignment.
            </p>

            <form onSubmit={handleCreateReport} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Report / Program Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Ward 12 Voter Registration Camp"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as PartyReport["category"])
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="Voter Outreach">Voter Outreach</option>
                    <option value="Rally / Campaign">Rally / Campaign</option>
                    <option value="Relief Work">Relief Work</option>
                    <option value="Ward Issue">Ward Issue</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Ward / Organizational Unit
                  </label>
                  <select
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="Ward 12 (Sutrapur)">
                      Ward 12 (Sutrapur)
                    </option>
                    <option value="Ward 08 (Kotwali)">Ward 08 (Kotwali)</option>
                    <option value="Ward 15 (Wari)">Ward 15 (Wari)</option>
                    <option value="Ward 21 (Shahbagh)">
                      Ward 21 (Shahbagh)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Exact Street / Venue Location *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Dhupkhola Field, Sutrapur, Dhaka"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Map Latitude
                  </label>
                  <input
                    type="text"
                    value={lat}
                    onChange={(e) => setLat(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Map Longitude
                  </label>
                  <input
                    type="text"
                    value={lng}
                    onChange={(e) => setLng(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Detailed Description *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the local civic issue, campaign plan, or resource requirement..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 flex items-center gap-1.5">
                  <Camera className="w-4 h-4" /> Attach Field Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="text-sm"
                />
                {photoPreview && (
                  <img
                    src={photoPreview}
                    alt="Preview"
                    className="mt-3 h-40 w-full object-cover rounded-lg border"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#0B1F44] hover:bg-[#14326b] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Report to Central Admin
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: 5-STEP WORKFLOW & ROLE ACTIONS */}
        {activeTab === "workflow" && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h2 className="text-xl font-bold text-[#0B1F44]">
                Live Reports & Role-Based Action Queue
              </h2>
              <span className="text-xs bg-white px-3 py-1.5 rounded-lg border font-medium">
                Logged in as: <strong>{currentRole}</strong> (Actions adapt to
                your role)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col"
                >
                  <div className="relative h-48 bg-slate-200">
                    <img
                      src={report.photoUrl}
                      alt={report.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#0B1F44] text-white text-xs font-bold px-2.5 py-1 rounded">
                      {report.id} • {report.category}
                    </span>
                    <span
                      className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${
                        report.status === "Resolved"
                          ? "bg-emerald-600 text-white"
                          : report.status === "Submitted"
                          ? "bg-amber-500 text-white"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-bold text-lg text-[#0B1F44]">
                        {report.title}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-red-600" />
                        {report.ward} — {report.location} (GPS: {report.lat},{" "}
                        {report.lng})
                      </p>
                      <p className="text-sm text-slate-700 mt-3">
                        {report.description}
                      </p>

                      <div className="mt-3 p-3 bg-slate-50 rounded-lg border text-xs space-y-1">
                        <p>
                          <strong>Assigned Unit:</strong> {report.assignedUnit}
                        </p>
                        <p>
                          <strong>Latest Update:</strong> {report.progressNote}
                        </p>
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${report.lat}&mlon=${report.lng}#map=16/${report.lat}/${report.lng}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 underline inline-block mt-1 font-semibold"
                        >
                          View Exact Pin on OpenStreetMap →
                        </a>
                      </div>

                      {report.evidenceUrl && (
                        <div className="mt-3">
                          <p className="text-xs font-bold text-emerald-700 mb-1">
                            ✓ Resolution Proof Submitted:
                          </p>
                          <img
                            src={report.evidenceUrl}
                            alt="Resolution Evidence"
                            className="h-24 w-full object-cover rounded border border-emerald-300"
                          />
                        </div>
                      )}
                    </div>

                    {/* ROLE-BASED CONTROLS */}
                    <div className="pt-3 border-t flex flex-wrap gap-2">
                      {(currentRole === "Admin" ||
                        currentRole === "Super Admin") &&
                        report.status === "Submitted" && (
                          <button
                            onClick={() =>
                              handleAssignWard(
                                report.id,
                                `${report.ward} Committee`
                              )
                            }
                            className="bg-[#0B1F44] text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-blue-900"
                          >
                            Step 2: Assign to {report.ward}
                          </button>
                        )}

                      {(currentRole === "Ward Authority" ||
                        currentRole === "Super Admin") &&
                        report.status === "Assigned to Ward" && (
                          <button
                            onClick={() =>
                              handleUpdateProgress(
                                report.id,
                                "Ward volunteers mobilized on location."
                              )
                            }
                            className="bg-blue-600 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-blue-700"
                          >
                            Step 3: Start & Post Progress
                          </button>
                        )}

                      {(currentRole === "Ward Authority" ||
                        currentRole === "Super Admin") &&
                        report.status === "In Progress" && (
                          <button
                            onClick={() => handleSubmitEvidence(report.id)}
                            className="bg-amber-600 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-amber-700"
                          >
                            Step 4: Submit Resolution Evidence
                          </button>
                        )}

                      {(currentRole === "Admin" ||
                        currentRole === "Super Admin") &&
                        report.status === "Evidence Submitted" && (
                          <button
                            onClick={() => handleMarkResolved(report.id)}
                            className="bg-emerald-600 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-emerald-700"
                          >
                            Step 5: Verify & Mark Resolved
                          </button>
                        )}

                      {report.status === "Resolved" && (
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Completed &
                          Verified
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PARTY MEMBERS & ROLE MANAGEMENT */}
        {activeTab === "members" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-[#0B1F44] mb-4">
                Registered Party Members & Office Bearers
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-700 uppercase text-xs">
                    <tr>
                      <th className="p-3">ID</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Ward / Unit</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Phone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {members.map((m) => (
                      <tr key={m.id}>
                        <td className="p-3 font-mono text-xs">{m.id}</td>
                        <td className="p-3 font-semibold">{m.name}</td>
                        <td className="p-3">{m.ward}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#0B1F44]/10 text-[#0B1F44]">
                            {m.role}
                          </span>
                        </td>
                        <td className="p-3 text-slate-600">{m.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-[#0B1F44] mb-2">
                Add Party Member / Assign Role
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                {currentRole === "Super Admin" || currentRole === "Admin"
                  ? "Register a new grassroots volunteer or assign a Ward Authority."
                  : "Switch to Admin or Super Admin to register new members."}
              </p>

              <form onSubmit={handleAddMember} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  disabled={
                    currentRole !== "Super Admin" && currentRole !== "Admin"
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Phone Number (e.g. 017...)"
                  value={newMemberPhone}
                  onChange={(e) => setNewMemberPhone(e.target.value)}
                  disabled={
                    currentRole !== "Super Admin" && currentRole !== "Admin"
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
                <select
                  value={newMemberWard}
                  onChange={(e) => setNewMemberWard(e.target.value)}
                  disabled={
                    currentRole !== "Super Admin" && currentRole !== "Admin"
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="Ward 12 (Sutrapur)">Ward 12 (Sutrapur)</option>
                  <option value="Ward 08 (Kotwali)">Ward 08 (Kotwali)</option>
                  <option value="Ward 15 (Wari)">Ward 15 (Wari)</option>
                  <option value="Central Office">Central Office</option>
                </select>
                <select
                  value={newMemberRole}
                  onChange={(e) => setNewMemberRole(e.target.value as Role)}
                  disabled={
                    currentRole !== "Super Admin" && currentRole !== "Admin"
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="Member">Member</option>
                  <option value="Ward Authority">Ward Authority</option>
                  <option value="Admin">Admin</option>
                  <option value="Super Admin">Super Admin</option>
                </select>
                <button
                  type="submit"
                  disabled={
                    currentRole !== "Super Admin" && currentRole !== "Admin"
                  }
                  className="w-full bg-[#0B1F44] disabled:bg-slate-300 text-white font-bold py-2.5 rounded-lg text-sm"
                >
                  Register Member
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}