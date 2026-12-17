
import { useEffect, useState } from "react";
import {
  Search, Menu, X, MapPin, Users, Vote, ArrowUpRight,
  ChevronRight, Globe2, Shield, BarChart3, Landmark,
  Sparkles, Radio, LogIn, LogOut, LoaderCircle,
  CalendarDays, LayoutDashboard, Plus, Pencil, Trash2,
  RefreshCw, Save, User, Building2
} from "lucide-react";
import { IndiaMap } from "vardhan-maps/react";
import API from "./api";
import "./App.css";

const states = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu",
  "Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Andaman and Nicobar Islands","Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu","Delhi",
  "Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
];

const leaders = [
  {
    name: "Narendra Modi",
    party: "Bharatiya Janata Party",
    role: "Prime Minister of India",
    initials: "NM",
    color: "orange",
    bio: "Indian political leader. Refer to official sources for current public information."
  },
  {
    name: "Rahul Gandhi",
    party: "Indian National Congress",
    role: "Member of Parliament",
    initials: "RG",
    color: "blue",
    bio: "Indian political leader. Refer to official sources for current public information."
  }
];

const getList = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.results)) return payload.results;
  if (payload?.data && typeof payload.data === "object") return [payload.data];
  if (payload?._id) return [payload];
  return [];
};

const emptyCandidate = {
  name: "",
  party: "",
  state: "Tamil Nadu",
  constituency: "",
  position: "Candidate",
  age: "",
  education: "",
  biography: "",
  photoUrl: "",
  electionYear: "",
  votes: 0
};

const emptyParty = {
  name: "",
  abbreviation: "",
  symbol: "",
  logoUrl: "",
  description: "",
  foundedYear: "",
  headquarters: ""
};

// STATE CRUD FIELDS
const stateFields = [
  { name: "name", label: "State / UT Name", required: true },
  { name: "capital", label: "Capital" },
  { name: "region", label: "Region" },
  { name: "type", label: "Type (State / Union Territory)" },
  { name: "lokSabhaSeats", label: "Lok Sabha Seats", type: "number" },
  { name: "totalConstituencies", label: "Total Constituencies", type: "number" },
  { name: "imageUrl", label: "Image URL" },
  { name: "description", label: "Description", type: "textarea" }
];

// ELECTION CRUD FIELDS
const electionFields = [
  { name: "title", label: "Election Title", required: true },
  { name: "electionType", label: "Election Type", required: true },
  { name: "state", label: "State / UT", required: true },
  { name: "year", label: "Election Year", type: "number", required: true },
  { name: "electionDate", label: "Election Date", type: "date" },
  { name: "totalSeats", label: "Total Seats", type: "number" },
  { name: "winningParty", label: "Winning Party" },
  { name: "status", label: "Status" },
  { name: "officialSource", label: "Official Source URL" },
  { name: "description", label: "Description", type: "textarea" }
];

// CONSTITUENCY CRUD FIELDS
const constituencyFields = [
  { name: "name", label: "Constituency Name", required: true },
  { name: "state", label: "State / UT", required: true },
  { name: "district", label: "District", required: true },
  { name: "constituencyType", label: "Constituency Type" },
  { name: "reservedFor", label: "Reserved For" },
  { name: "totalVoters", label: "Total Voters", type: "number" },
  { name: "electionYear", label: "Election Year", type: "number" },
  { name: "description", label: "Description", type: "textarea" }
];

// REUSABLE CRUD COMPONENT FOR STATES, ELECTIONS, CONSTITUENCIES
function GenericCrud({
  title,
  endpoint,
  fields,
  records,
  refresh,
  setMessage,
  setError,
  adminSearch
}) {
  const makeEmpty = () =>
    Object.fromEntries(fields.map((field) => [field.name, ""]));

  const [form, setForm] = useState(makeEmpty);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setForm(makeEmpty());
    setEditingId(null);
    setMessage("");
    setError("");
  };

  const editRecord = (record) => {
    const nextForm = makeEmpty();

    fields.forEach((field) => {
      nextForm[field.name] = record[field.name] ?? "";
    });

    setForm(nextForm);
    setEditingId(record._id);
    setMessage("");
    setError("");

    document.getElementById(`${endpoint}-form`)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const saveRecord = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const payload = { ...form };

      fields.forEach((field) => {
        if (field.type === "number") {
          payload[field.name] =
            payload[field.name] === "" ? undefined : Number(payload[field.name]);
        }
      });

      if (editingId) {
        await API.put(`${endpoint}/${editingId}`, payload);
        setMessage(`${title} updated successfully!`);
      } else {
        await API.post(endpoint, payload);
        setMessage(`${title} added successfully!`);
      }

      setForm(makeEmpty());
      setEditingId(null);
      await refresh();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        `Unable to save ${title.toLowerCase()}. Check the required fields.`
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteRecord = async (id) => {
    if (!window.confirm(`Are you sure you want to delete this ${title.toLowerCase()}?`)) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await API.delete(`${endpoint}/${id}`);
      setMessage(`${title} deleted successfully!`);

      if (editingId === id) {
        setForm(makeEmpty());
        setEditingId(null);
      }

      await refresh();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        `Unable to delete ${title.toLowerCase()}.`
      );
    }
  };

  const filteredRecords = records.filter((record) =>
    fields.map((field) => String(record[field.name] ?? ""))
      .join(" ")
      .toLowerCase()
      .includes(adminSearch.toLowerCase())
  );

  return (
    <>
      <div className="dashboard-form-card" id={`${endpoint}-form`}>
        <div className="form-title">
          <h3>{editingId ? `Edit ${title}` : `Add New ${title}`}</h3>
          <button className="secondary-button" type="button" onClick={resetForm}>
            <Plus size={15} /> New
          </button>
        </div>

        <form onSubmit={saveRecord} className="candidate-admin-form">
          {fields.map((field) => (
            <label
              key={field.name}
              className={field.type === "textarea" ? "form-full" : ""}
            >
              {field.label}{field.required ? " *" : ""}
              {field.type === "textarea" ? (
                <textarea
                  rows="3"
                  required={field.required || false}
                  value={form[field.name]}
                  onChange={(e) =>
                    setForm({ ...form, [field.name]: e.target.value })
                  }
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  required={field.required || false}
                  value={form[field.name]}
                  onChange={(e) =>
                    setForm({ ...form, [field.name]: e.target.value })
                  }
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              )}
            </label>
          ))}

          <div className="form-full form-actions">
            <button className="primary-button" type="submit" disabled={saving}>
              {saving
                ? <LoaderCircle className="loading-spinner" size={17} />
                : <Save size={17} />}
              {saving
                ? "Saving..."
                : editingId
                  ? `Update ${title}`
                  : `Add ${title}`}
            </button>

            <button className="secondary-button" type="button" onClick={resetForm}>
              Clear
            </button>
          </div>
        </form>
      </div>

      <div className="dashboard-list-card">
        <div className="form-title">
          <h3>{title} Records ({records.length})</h3>
          <span className="section-count">DATABASE</span>
        </div>

        {filteredRecords.length === 0 ? (
          <p>No matching {title.toLowerCase()} records found.</p>
        ) : (
          <div className="admin-record-list">
            {filteredRecords.map((record) => (
              <article className="admin-record" key={record._id}>
                <div className="admin-record-avatar">
                  {title === "States"
                    ? <MapPin />
                    : title === "Elections"
                      ? <Vote />
                      : <Building2 />}
                </div>

                <div className="admin-record-info">
                  <strong>
                    {record.name || record.title || "Unnamed Record"}
                  </strong>

                  {fields
                    .filter((field) =>
                      !["description", "imageUrl", "officialSource"].includes(field.name)
                    )
                    .slice(1, 4)
                    .map((field) => (
                      <p key={field.name}>
                        {field.label}: {record[field.name] || "Not available"}
                      </p>
                    ))}
                </div>

                <div className="record-actions">
                  <button
                    title="Edit"
                    type="button"
                    onClick={() => editRecord(record)}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete"
                    type="button"
                    onClick={() => deleteRecord(record._id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function App() {
  const [selectedState, setSelectedState] = useState("Tamil Nadu");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const [apiStates, setApiStates] = useState([]);
  const [apiCandidates, setApiCandidates] = useState([]);
  const [apiParties, setApiParties] = useState([]);
  const [apiElections, setApiElections] = useState([]);
  const [apiConstituencies, setApiConstituencies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [admin, setAdmin] = useState(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [dashboardTab, setDashboardTab] = useState("Overview");
  const [candidateForm, setCandidateForm] = useState(emptyCandidate);
  const [editingId, setEditingId] = useState(null);

  const [partyForm, setPartyForm] = useState(emptyParty);
  const [editingPartyId, setEditingPartyId] = useState(null);

  const [saving, setSaving] = useState(false);
  const [adminMessage, setAdminMessage] = useState("");
  const [adminError, setAdminError] = useState("");
  const [adminSearch, setAdminSearch] = useState("");

  const filteredStates = states.filter((state) =>
    state.toLowerCase().includes(search.toLowerCase())
  );

  const fetchData = async () => {
    setLoading(true);
    setApiError("");

    const endpoints = [
      { url: "/states", setter: setApiStates },
      { url: "/candidates", setter: setApiCandidates },
      { url: "/parties", setter: setApiParties },
      { url: "/elections", setter: setApiElections },
      { url: "/constituencies", setter: setApiConstituencies }
    ];

    const results = await Promise.allSettled(
      endpoints.map((item) => API.get(item.url))
    );

    let failed = false;

    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        endpoints[index].setter(getList(result.value.data));
      } else {
        failed = true;
        console.error(endpoints[index].url, result.reason);
      }
    });

    if (failed) {
      setApiError("Some information could not be loaded. Check your backend server.");
    }

    setLoading(false);
  };

  useEffect(() => {
    const token = localStorage.getItem("votesphere_token");

    if (token) {
      API.defaults.headers.common.Authorization = `Bearer ${token}`;
      setAdmin({
        email: localStorage.getItem("votesphere_admin_email") || "Admin"
      });
    }

    fetchData();
  }, []);

  const handleStateClick = (name) => {
    const stateName = typeof name === "string"
      ? name
      : name?.name || name?.state || "";

    const matched = states.find(
      (state) => state.toLowerCase() === stateName.toLowerCase()
    );

    if (matched) {
      setSelectedState(matched);
      setActiveTab("Overview");
      document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const selectedStateData = apiStates.find(
    (item) => item.name?.toLowerCase() === selectedState.toLowerCase()
  );

  const selectedCandidates = apiCandidates.filter(
    (item) => item.state?.toLowerCase() === selectedState.toLowerCase()
  );

  const selectedElections = apiElections.filter(
    (item) => item.state?.toLowerCase() === selectedState.toLowerCase()
  );

  const handleAdminLogin = async (event) => {
    event.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    try {
      const response = await API.post("/admin/login", {
        email: adminEmail,
        password: adminPassword
      });

      const token = response.data.token;
      if (!token) throw new Error("Login token was not returned.");

      localStorage.setItem("votesphere_token", token);
      localStorage.setItem("votesphere_admin_email", adminEmail);
      API.defaults.headers.common.Authorization = `Bearer ${token}`;

      setAdmin({ email: response.data.admin?.email || adminEmail });
      setAdminPassword("");
      setAdminOpen(false);
      setDashboardTab("Overview");
    } catch (error) {
      setLoginError(error.response?.data?.message || "Login failed.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("votesphere_token");
    localStorage.removeItem("votesphere_admin_email");
    delete API.defaults.headers.common.Authorization;
    setAdmin(null);
    setAdminOpen(false);
  };

  // CANDIDATE CRUD
  const resetCandidateForm = () => {
    setCandidateForm(emptyCandidate);
    setEditingId(null);
    setAdminError("");
    setAdminMessage("");
  };

  const saveCandidate = async (event) => {
    event.preventDefault();
    setSaving(true);
    setAdminError("");
    setAdminMessage("");

    const wasEditing = Boolean(editingId);

    try {
      const payload = {
        ...candidateForm,
        age: candidateForm.age ? Number(candidateForm.age) : undefined,
        electionYear: candidateForm.electionYear
          ? Number(candidateForm.electionYear)
          : undefined,
        votes: Number(candidateForm.votes || 0)
      };

      if (editingId) {
        await API.put(`/candidates/${editingId}`, payload);
      } else {
        await API.post("/candidates", payload);
      }

      setCandidateForm(emptyCandidate);
      setEditingId(null);
      setAdminMessage(
        wasEditing
          ? "Candidate updated successfully!"
          : "Candidate added successfully!"
      );
      await fetchData();
    } catch (error) {
      setAdminError(error.response?.data?.message || "Unable to save candidate.");
    } finally {
      setSaving(false);
    }
  };

  const editCandidate = (candidate) => {
    setCandidateForm({
      ...emptyCandidate,
      ...candidate,
      age: candidate.age ?? "",
      electionYear: candidate.electionYear ?? ""
    });
    setEditingId(candidate._id);
    setDashboardTab("Candidates");
    setAdminMessage("");
    setAdminError("");
    document.getElementById("candidate-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const deleteCandidate = async (id) => {
    if (!window.confirm("Are you sure you want to delete this candidate?")) return;

    setAdminError("");
    setAdminMessage("");

    try {
      await API.delete(`/candidates/${id}`);
      setAdminMessage("Candidate deleted successfully!");
      await fetchData();
      if (editingId === id) resetCandidateForm();
    } catch (error) {
      setAdminError(error.response?.data?.message || "Unable to delete candidate.");
    }
  };

  // PARTY CRUD
  const resetPartyForm = () => {
    setPartyForm(emptyParty);
    setEditingPartyId(null);
    setAdminError("");
    setAdminMessage("");
  };

  const saveParty = async (event) => {
    event.preventDefault();
    setSaving(true);
    setAdminError("");
    setAdminMessage("");

    const wasEditing = Boolean(editingPartyId);

    try {
      const payload = {
        ...partyForm,
        foundedYear: partyForm.foundedYear
          ? Number(partyForm.foundedYear)
          : undefined
      };

      if (editingPartyId) {
        await API.put(`/parties/${editingPartyId}`, payload);
      } else {
        await API.post("/parties", payload);
      }

      setPartyForm(emptyParty);
      setEditingPartyId(null);
      setAdminMessage(
        wasEditing
          ? "Party updated successfully!"
          : "Party added successfully!"
      );
      await fetchData();
    } catch (error) {
      setAdminError(error.response?.data?.message || "Unable to save party.");
    } finally {
      setSaving(false);
    }
  };

  const editParty = (party) => {
    setPartyForm({
      ...emptyParty,
      ...party,
      foundedYear: party.foundedYear ?? ""
    });
    setEditingPartyId(party._id);
    setDashboardTab("Parties");
    setAdminMessage("");
    setAdminError("");
    document.getElementById("party-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const deleteParty = async (id) => {
    if (!window.confirm("Are you sure you want to delete this political party?")) return;

    setAdminError("");
    setAdminMessage("");

    try {
      await API.delete(`/parties/${id}`);
      setAdminMessage("Party deleted successfully!");
      await fetchData();

      if (editingPartyId === id) {
        setPartyForm(emptyParty);
        setEditingPartyId(null);
      }
    } catch (error) {
      setAdminError(error.response?.data?.message || "Unable to delete party.");
    }
  };

  const renderTabContent = () => {
    if (loading) {
      return (
        <div className="tab-content">
          <LoaderCircle className="loading-spinner" size={25} />
          <strong>Loading information...</strong>
        </div>
      );
    }

    if (activeTab === "Overview") {
      return (
        <div className="tab-content">
          <div className="tab-symbol"><Globe2 size={22} /></div>
          <strong>{selectedState}</strong>
          {selectedStateData ? (
            <>
              <p>Capital: {selectedStateData.capital || "Not available"}</p>
              <p>Region: {selectedStateData.region || "Not available"}</p>
              <p>Constituencies: {selectedStateData.totalConstituencies ?? "Not available"}</p>
              <p>Lok Sabha seats: {selectedStateData.lokSabhaSeats ?? "Not available"}</p>
              <span className="data-note">DATABASE RECORD</span>
            </>
          ) : (
            <p>No database record currently available for this region.</p>
          )}
        </div>
      );
    }

    if (activeTab === "Parties") {
      return (
        <div className="tab-content">
          <div className="tab-symbol"><Landmark size={22} /></div>
          <strong>Political Parties</strong>
          {apiParties.length === 0 ? <p>No party records available yet.</p> :
            <div className="api-record-list">
              {apiParties.map((party) => (
                <article className="api-record" key={party._id || party.name}>
                  <strong>{party.name}</strong>
                  <p>Abbreviation: {party.abbreviation || "Not available"}</p>
                  <p>Symbol: {party.symbol || "Not available"}</p>
                </article>
              ))}
            </div>
          }
        </div>
      );
    }

    if (activeTab === "Candidates") {
      return (
        <div className="tab-content">
          <div className="tab-symbol"><Users size={22} /></div>
          <strong>Candidates in {selectedState}</strong>
          {selectedCandidates.length === 0 ? <p>No candidate records available for this state yet.</p> :
            <div className="api-record-list">
              {selectedCandidates.map((candidate) => (
                <article className="api-record" key={candidate._id || candidate.name}>
                  <strong>{candidate.name}</strong>
                  <p>Party: {candidate.party}</p>
                  <p>Constituency: {candidate.constituency}</p>
                  <p>Election year: {candidate.electionYear || "Not available"}</p>
                  {candidate.photoUrl && <img className="candidate-photo" src={candidate.photoUrl} alt={candidate.name} />}
                </article>
              ))}
            </div>
          }
        </div>
      );
    }

    if (activeTab === "Elections") {
      return (
        <div className="tab-content">
          <div className="tab-symbol"><CalendarDays size={22} /></div>
          <strong>Elections in {selectedState}</strong>
          {selectedElections.length === 0 ? <p>No election records available yet.</p> :
            <div className="api-record-list">
              {selectedElections.map((election) => (
                <article className="api-record" key={election._id || election.title}>
                  <strong>{election.title}</strong>
                  <p>Type: {election.electionType}</p>
                  <p>Year: {election.year}</p>
                  <p>Status: {election.status}</p>
                </article>
              ))}
            </div>
          }
        </div>
      );
    }

    return null;
  };

  const renderDashboard = () => {
    if (!admin) return null;

    const filteredCandidates = apiCandidates.filter((candidate) =>
      `${candidate.name} ${candidate.party} ${candidate.state}`
        .toLowerCase().includes(adminSearch.toLowerCase())
    );

    const filteredParties = apiParties.filter((party) =>
      `${party.name} ${party.abbreviation} ${party.headquarters}`
        .toLowerCase().includes(adminSearch.toLowerCase())
    );

    return (
      <section className="admin-dashboard section" id="admin-dashboard">
        <div className="section-heading">
          <div>
            <div className="eyebrow">CONTROL CENTER</div>
            <h2>Admin <span>Dashboard.</span></h2>
            <p>Manage VoteSphere India database information.</p>
          </div>
          <button className="secondary-button" onClick={handleAdminLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="dashboard-welcome">
          <div>
            <strong>Welcome, Administrator</strong>
            <p>{admin.email}</p>
          </div>
          <button className="primary-button" onClick={fetchData}>
            <RefreshCw size={16} /> Refresh Data
          </button>
        </div>

        <div className="dashboard-stats">
          <div className="dashboard-stat"><Users /><strong>{apiCandidates.length}</strong><span>Candidates</span></div>
          <div className="dashboard-stat"><Landmark /><strong>{apiParties.length}</strong><span>Parties</span></div>
          <div className="dashboard-stat"><MapPin /><strong>{apiStates.length}</strong><span>States / UTs</span></div>
          <div className="dashboard-stat"><Vote /><strong>{apiElections.length}</strong><span>Elections</span></div>
          <div className="dashboard-stat"><Building2 /><strong>{apiConstituencies.length}</strong><span>Constituencies</span></div>
        </div>

        <div className="dashboard-tabs">
          {["Overview", "Candidates", "Parties", "States", "Elections", "Constituencies"].map((tab) => (
            <button
              key={tab}
              className={dashboardTab === tab ? "active" : ""}
              onClick={() => {
                setDashboardTab(tab);
                setAdminMessage("");
                setAdminError("");
                setAdminSearch("");
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {adminMessage && <div className="admin-success">{adminMessage}</div>}
        {adminError && <div className="admin-error">{adminError}</div>}

        {dashboardTab === "Overview" && (
          <div className="dashboard-overview">
            <div className="dashboard-info-card">
              <LayoutDashboard size={25} />
              <h3>Database Overview</h3>
              <p>Your dashboard is connected to the VoteSphere backend.</p>
              <p>Use the dashboard tabs to add, edit and delete records.</p>
            </div>
            <div className="dashboard-info-card">
              <Shield size={25} />
              <h3>Administrator Access</h3>
              <p>Authenticated account: {admin.email}</p>
              <p>Protected API requests use your login token.</p>
            </div>
          </div>
        )}

        {dashboardTab === "Candidates" && (
          <>
            <div className="dashboard-form-card" id="candidate-form">
              <div className="form-title">
                <h3>{editingId ? "Edit Candidate" : "Add New Candidate"}</h3>
                <button className="secondary-button" type="button" onClick={resetCandidateForm}>
                  <Plus size={15} /> New
                </button>
              </div>

              <form onSubmit={saveCandidate} className="candidate-admin-form">
                <label>Candidate Name *
                  <input required value={candidateForm.name} onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })} placeholder="Enter candidate name" />
                </label>
                <label>Political Party *
                  <input required value={candidateForm.party} onChange={(e) => setCandidateForm({ ...candidateForm, party: e.target.value })} placeholder="Enter party name" />
                </label>
                <label>State *
                  <select required value={candidateForm.state} onChange={(e) => setCandidateForm({ ...candidateForm, state: e.target.value })}>
                    {states.map((state) => <option key={state}>{state}</option>)}
                  </select>
                </label>
                <label>Constituency *
                  <input required value={candidateForm.constituency} onChange={(e) => setCandidateForm({ ...candidateForm, constituency: e.target.value })} placeholder="Enter constituency" />
                </label>
                <label>Position
                  <input value={candidateForm.position} onChange={(e) => setCandidateForm({ ...candidateForm, position: e.target.value })} placeholder="Candidate / MP / MLA" />
                </label>
                <label>Age
                  <input type="number" min="18" value={candidateForm.age} onChange={(e) => setCandidateForm({ ...candidateForm, age: e.target.value })} />
                </label>
                <label>Education
                  <input value={candidateForm.education} onChange={(e) => setCandidateForm({ ...candidateForm, education: e.target.value })} placeholder="Education" />
                </label>
                <label>Election Year
                  <input type="number" value={candidateForm.electionYear} onChange={(e) => setCandidateForm({ ...candidateForm, electionYear: e.target.value })} placeholder="2024" />
                </label>
                <label>Photo URL
                  <input value={candidateForm.photoUrl} onChange={(e) => setCandidateForm({ ...candidateForm, photoUrl: e.target.value })} placeholder="Image URL" />
                </label>
                <label>Votes
                  <input type="number" min="0" value={candidateForm.votes} onChange={(e) => setCandidateForm({ ...candidateForm, votes: e.target.value })} />
                </label>
                <label className="form-full">Biography
                  <textarea rows="3" value={candidateForm.biography} onChange={(e) => setCandidateForm({ ...candidateForm, biography: e.target.value })} placeholder="Enter verified public biography" />
                </label>
                <div className="form-full form-actions">
                  <button className="primary-button" type="submit" disabled={saving}>
                    {saving ? <LoaderCircle className="loading-spinner" size={17} /> : <Save size={17} />}
                    {saving ? "Saving..." : editingId ? "Update Candidate" : "Add Candidate"}
                  </button>
                  <button className="secondary-button" type="button" onClick={resetCandidateForm}>Clear</button>
                </div>
              </form>
            </div>

            <div className="dashboard-list-card">
              <div className="form-title">
                <h3>Candidate Records ({apiCandidates.length})</h3>
                <div className="search-box admin-search">
                  <Search size={16} />
                  <input value={adminSearch} onChange={(e) => setAdminSearch(e.target.value)} placeholder="Search candidates..." />
                </div>
              </div>

              {filteredCandidates.length === 0 ? <p>No matching candidate records.</p> :
                <div className="admin-record-list">
                  {filteredCandidates.map((candidate) => (
                    <article className="admin-record" key={candidate._id}>
                      <div className="admin-record-avatar">
                        {candidate.photoUrl ? <img src={candidate.photoUrl} alt={candidate.name} /> : <User />}
                      </div>
                      <div className="admin-record-info">
                        <strong>{candidate.name}</strong>
                        <p>{candidate.party} · {candidate.state}</p>
                        <small>{candidate.constituency}</small>
                      </div>
                      <div className="record-actions">
                        <button title="Edit" onClick={() => editCandidate(candidate)}><Pencil size={17} /></button>
                        <button title="Delete" onClick={() => deleteCandidate(candidate._id)}><Trash2 size={17} /></button>
                      </div>
                    </article>
                  ))}
                </div>
              }
            </div>
          </>
        )}

        {dashboardTab === "Parties" && (
          <>
            <div className="dashboard-form-card" id="party-form">
              <div className="form-title">
                <h3>{editingPartyId ? "Edit Political Party" : "Add New Political Party"}</h3>
                <button className="secondary-button" type="button" onClick={resetPartyForm}>
                  <Plus size={15} /> New
                </button>
              </div>

              <form onSubmit={saveParty} className="candidate-admin-form">
                <label>Party Name *
                  <input required value={partyForm.name} onChange={(e) => setPartyForm({ ...partyForm, name: e.target.value })} placeholder="Enter political party name" />
                </label>
                <label>Abbreviation *
                  <input required value={partyForm.abbreviation} onChange={(e) => setPartyForm({ ...partyForm, abbreviation: e.target.value })} placeholder="Example: ABC" />
                </label>
                <label>Election Symbol
                  <input value={partyForm.symbol} onChange={(e) => setPartyForm({ ...partyForm, symbol: e.target.value })} placeholder="Enter party symbol" />
                </label>
                <label>Founded Year
                  <input type="number" min="1800" max="2100" value={partyForm.foundedYear} onChange={(e) => setPartyForm({ ...partyForm, foundedYear: e.target.value })} placeholder="Example: 1980" />
                </label>
                <label>Headquarters
                  <input value={partyForm.headquarters} onChange={(e) => setPartyForm({ ...partyForm, headquarters: e.target.value })} placeholder="Enter headquarters" />
                </label>
                <label>Party Logo URL
                  <input value={partyForm.logoUrl} onChange={(e) => setPartyForm({ ...partyForm, logoUrl: e.target.value })} placeholder="Enter image URL" />
                </label>
                <label className="form-full">Description
                  <textarea rows="3" value={partyForm.description} onChange={(e) => setPartyForm({ ...partyForm, description: e.target.value })} placeholder="Enter party description" />
                </label>
                <div className="form-full form-actions">
                  <button className="primary-button" type="submit" disabled={saving}>
                    {saving ? <LoaderCircle className="loading-spinner" size={17} /> : <Save size={17} />}
                    {saving ? "Saving..." : editingPartyId ? "Update Party" : "Add Party"}
                  </button>
                  <button className="secondary-button" type="button" onClick={resetPartyForm}>Clear</button>
                </div>
              </form>
            </div>

            <div className="dashboard-list-card">
              <div className="form-title">
                <h3>Political Party Records ({apiParties.length})</h3>
                <div className="search-box admin-search">
                  <Search size={16} />
                  <input value={adminSearch} onChange={(e) => setAdminSearch(e.target.value)} placeholder="Search parties..." />
                </div>
              </div>

              {filteredParties.length === 0 ? (
                <p>No matching political party records.</p>
              ) : (
                <div className="admin-record-list">
                  {filteredParties.map((party) => (
                    <article className="admin-record" key={party._id}>
                      <div className="admin-record-avatar">
                        {party.logoUrl ? <img src={party.logoUrl} alt={party.name} /> : <Landmark />}
                      </div>
                      <div className="admin-record-info">
                        <strong>{party.name}</strong>
                        <p>{party.abbreviation || "No abbreviation"} · {party.symbol || "No symbol"}</p>
                        <small>{party.headquarters || "Headquarters not added"}</small>
                      </div>
                      <div className="record-actions">
                        <button title="Edit Party" onClick={() => editParty(party)}><Pencil size={17} /></button>
                        <button title="Delete Party" onClick={() => deleteParty(party._id)}><Trash2 size={17} /></button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {dashboardTab === "States" && (
          <GenericCrud
            title="States"
            endpoint="/states"
            fields={stateFields}
            records={apiStates}
            refresh={fetchData}
            setMessage={setAdminMessage}
            setError={setAdminError}
            adminSearch={adminSearch}
          />
        )}

        {dashboardTab === "Elections" && (
          <GenericCrud
            title="Elections"
            endpoint="/elections"
            fields={electionFields}
            records={apiElections}
            refresh={fetchData}
            setMessage={setAdminMessage}
            setError={setAdminError}
            adminSearch={adminSearch}
          />
        )}

        {dashboardTab === "Constituencies" && (
          <GenericCrud
            title="Constituencies"
            endpoint="/constituencies"
            fields={constituencyFields}
            records={apiConstituencies}
            refresh={fetchData}
            setMessage={setAdminMessage}
            setError={setAdminError}
            adminSearch={adminSearch}
          />
        )}
      </section>
    );
  };

  return (
    <div className="app">
      <div className="top-line" />

      <nav className="navbar">
        <a className="brand" href="#home">
          <div className="brand-icon"><Vote size={23} /></div>
          <span>VoteSphere<span className="brand-dot">.</span></span>
          <small>INDIA</small>
        </a>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("explorer")}>Explore States</button>
          <button onClick={() => scrollTo("leaders")}>Leaders</button>
          <button onClick={() => scrollTo("about")}>About</button>
          {admin && <button onClick={() => scrollTo("admin-dashboard")}>Dashboard</button>}
        </div>

        <div className="nav-actions">
          <button className="admin-button" onClick={() => setAdminOpen(!adminOpen)}>
            <Shield size={16} /> {admin ? "Admin Account" : "Admin Login"}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {adminOpen && (
        <div className="admin-notice">
          <Shield size={22} />
          <div className="admin-panel-content">
            {admin ? (
              <>
                <strong>Administrator Logged In</strong>
                <p>Signed in as {admin.email}</p>
                <button className="admin-action-button" onClick={handleAdminLogout}><LogOut size={15} /> Logout</button>
                <button className="admin-action-button" onClick={() => { setAdminOpen(false); scrollTo("admin-dashboard"); }}><LayoutDashboard size={15} /> Open Dashboard</button>
              </>
            ) : (
              <>
                <strong>Administrator Login</strong>
                <p>Login using your registered administrator account.</p>
                <form className="admin-login-form" onSubmit={handleAdminLogin}>
                  <input type="email" placeholder="Admin email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} required />
                  <input type="password" placeholder="Admin password" value={adminPassword} onChange={(e) => setAdminPassword(e.target.value)} required />
                  <button type="submit" disabled={loginLoading}>
                    {loginLoading ? "Logging in..." : <><LogIn size={15} /> Login</>}
                  </button>
                </form>
                {loginError && <p className="admin-error">{loginError}</p>}
              </>
            )}
          </div>
          <button className="admin-close" onClick={() => setAdminOpen(false)}><X size={18} /></button>
        </div>
      )}

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span className="live-dot" /> YOUR WINDOW INTO INDIAN DEMOCRACY</div>
            <h1>Explore the pulse<br />of <span>Indian Democracy.</span></h1>
            <p className="hero-description">
              Discover India's political landscape. Explore states, understand constituencies and learn about political leaders — all in one interactive experience.
            </p>
            <div className="hero-buttons">
              <button className="primary-button" onClick={() => scrollTo("explorer")}>Explore India <ArrowUpRight size={18} /></button>
              <button className="secondary-button" onClick={() => scrollTo("leaders")}>Discover Leaders <ChevronRight size={18} /></button>
            </div>
            <div className="hero-trust">
              <span><Shield size={15} /> Information-focused</span>
              <span><Globe2 size={15} /> All India coverage</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="india-card">
              <div className="map-heading">
                <span><MapPin size={15} /> INDIA OVERVIEW</span>
                <span className="map-live"><span className="live-dot" /> EXPLORE</span>
              </div>
              <div className="india-art real-india-map">
                <IndiaMap level="state" tooltip onStateClick={handleStateClick} />
              </div>
              <div className="map-bottom">
                <div><strong>28</strong><span>States</span></div>
                <div><strong>8</strong><span>Union Territories</span></div>
                <div><strong>36</strong><span>Regions</span></div>
              </div>
            </div>
            <div className="floating-card floating-top"><Sparkles size={17} /><span>Explore every state</span></div>
            <div className="floating-card floating-bottom"><BarChart3 size={17} /><span>Election information</span></div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stat-card"><div className="stat-icon purple"><Landmark /></div><div><strong>28</strong><span>Indian States</span></div></div>
          <div className="stat-card"><div className="stat-icon orange"><Globe2 /></div><div><strong>08</strong><span>Union Territories</span></div></div>
          <div className="stat-card"><div className="stat-icon green"><Users /></div><div><strong>{apiCandidates.length}</strong><span>Database Candidates</span></div></div>
          <div className="stat-card"><div className="stat-icon pink"><Vote /></div><div><strong>{apiElections.length}</strong><span>Election Records</span></div></div>
        </section>

        <section className="explorer-section section" id="explorer">
          <div className="section-heading">
            <div>
              <div className="eyebrow">DISCOVER YOUR REGION</div>
              <h2>Explore <span>India.</span></h2>
              <p>Select a state or Union Territory to explore its information.</p>
            </div>
            <div className="section-count">36 REGIONS</div>
          </div>

          {apiError && <div className="api-warning">{apiError}<button onClick={fetchData}>Retry</button></div>}

          <div className="explorer-layout">
            <div className="state-panel">
              <div className="search-box">
                <Search size={18} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search states and UTs..." />
                {search && <button onClick={() => setSearch("")}><X size={16} /></button>}
              </div>
              <div className="state-list">
                {filteredStates.map((state) => (
                  <button key={state} className={`state-item ${selectedState === state ? "selected" : ""}`} onClick={() => handleStateClick(state)}>
                    <MapPin size={15} /><span>{state}</span><ChevronRight size={15} />
                  </button>
                ))}
                {filteredStates.length === 0 && <p className="empty-message">No matching region found.</p>}
              </div>
            </div>

            <div className="state-detail">
              <div className="detail-top">
                <div className="detail-icon"><Landmark size={25} /></div>
                <span className="detail-tag">SELECTED REGION</span>
              </div>
              <div className="detail-content">
                <div className="eyebrow">INDIA / REGION EXPLORER</div>
                <h3>{selectedState}</h3>
                <p>Explore political parties, elected representatives, constituencies and election records for {selectedState}.</p>
                <div className="detail-tabs">
                  {["Overview","Parties","Candidates","Elections"].map((tab) => (
                    <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>
                  ))}
                </div>
                {renderTabContent()}
              </div>
            </div>
          </div>
        </section>

        <section className="leaders-section section" id="leaders">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PEOPLE IN PUBLIC LIFE</div>
              <h2>Meet the <span>Leaders.</span></h2>
              <p>Explore public profiles and political affiliations.</p>
            </div>
            <span className="section-count">FEATURED PROFILES</span>
          </div>
          <div className="leader-grid">
            {leaders.map((leader) => (
              <article className="leader-card" key={leader.name}>
                <div className={`leader-avatar ${leader.color}`}>{leader.initials}<span className="avatar-star">✦</span></div>
                <div className="leader-info">
                  <span className="leader-label">PUBLIC PROFILE</span>
                  <h3>{leader.name}</h3>
                  <p className="leader-role">{leader.role}</p>
                  <div className="party-name">{leader.party}</div>
                  <p className="leader-bio">{leader.bio}</p>
                </div>
                <div className="leader-footer"><span>INDIA</span><ArrowUpRight size={18} /></div>
              </article>
            ))}
          </div>
          <p className="source-note">Profiles are informational. Verify current public offices and affiliations against official sources.</p>
        </section>

        {renderDashboard()}

        <section className="about-section section" id="about">
          <div className="about-card">
            <div className="about-icon"><Radio size={26} /></div>
            <div>
              <div className="eyebrow">INFORMED. ENGAGED. DEMOCRATIC.</div>
              <h2>Understand the system.<br /><span>Explore the facts.</span></h2>
              <p>VoteSphere India is an informational platform designed to make election-related public information easier to explore.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <div className="brand-icon"><Vote size={20} /></div>
          <span>VoteSphere<span className="brand-dot">.</span></span>
          <small>INDIA</small>
        </a>
        <p>Explore democracy. Understand India.</p>
        <span>© 2026 VoteSphere India</span>
      </footer>
    </div>
  );
}

export default App;
