import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Lock,
  Unlock,
  Trash2,
  Edit3,
  ArrowLeft,
  Send,
  Mail,
  Briefcase,
  Eye,
  ShieldAlert,
  CheckCircle,
  RefreshCw,
} from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import {
  supabase,
  getProjects,
  saveProject,
  deleteProject,
  uploadProjectImage,
  getInquiries,
  deleteInquiry,
  ADMIN_PASSCODE,
  Project,
  Inquiry,
} from "../utils/supabase";

export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authenticating, setAuthenticating] = useState(false);

  // DB States
  const [projects, setProjects] = useState<Project[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    client: "",
    summary: "",
    challenge: "",
    solution: "",
    result: "",
    technologies: "",
    isConfidential: false,
    publicUrl: "",
    imageUrl: "",
  });

  const [formSuccess, setFormSuccess] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const useSupabaseAuth = Boolean(supabase);

  // Check existing Supabase session or local dev session
  useEffect(() => {
    const checkSession = async () => {
      if (supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          setIsAuthenticated(true);
          return;
        }
      }
      if (ADMIN_PASSCODE && sessionStorage.getItem("simputech_admin_auth") === "true") {
        setIsAuthenticated(true);
      }
    };
    checkSession();
  }, []);

  // Fetch db items from service
  const fetchDbItems = useCallback(async () => {
    setRefreshing(true);
    try {
      const [projData, inqData] = await Promise.all([getProjects(), getInquiries()]);
      setProjects(projData);
      setInquiries(inqData);
    } catch (err) {
      console.error("Failed to sync admin database items:", err);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchDbItems();
  }, [isAuthenticated, fetchDbItems]);

  // Auth Handler (Supabase Auth primary, env-configured local passcode fallback)
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthenticating(true);
    setAuthError(null);

    try {
      if (supabase && email.trim()) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: passcode,
        });
        if (!error) {
          setIsAuthenticated(true);
          setPasscode("");
          return;
        }
        // If Supabase Auth failed and no local passcode matches, surface error
        if (!ADMIN_PASSCODE || passcode.trim() !== ADMIN_PASSCODE.trim()) {
          setAuthError(error.message || "Invalid admin credentials.");
          setPasscode("");
          return;
        }
      }

      if (ADMIN_PASSCODE && passcode.trim() === ADMIN_PASSCODE.trim()) {
        setIsAuthenticated(true);
        sessionStorage.setItem("simputech_admin_auth", "true");
        setPasscode("");
      } else {
        setAuthError(
          useSupabaseAuth
            ? "Enter your Supabase Admin email and password."
            : ADMIN_PASSCODE
            ? "Invalid administrative key."
            : "Admin access disabled: configure Supabase Auth or VITE_ADMIN_PASSCODE in .env."
        );
        setPasscode("");
      }
    } finally {
      setAuthenticating(false);
    }
  };

  // Exit session
  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setIsAuthenticated(false);
    sessionStorage.removeItem("simputech_admin_auth");
  };

  // Image Upload helper
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const uploadedUrl = await uploadProjectImage(file);
      setFormData((prev) => ({ ...prev, imageUrl: uploadedUrl }));
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload image file.");
    } finally {
      setUploadingImage(false);
    }
  };

  // Delete project
  const handleDeleteProject = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete project.");
    }
  };

  // Select project for editing
  const handleEditClick = (project: Project) => {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      client: project.client,
      summary: project.summary,
      challenge: project.challenge,
      solution: project.solution,
      result: project.result,
      technologies: project.technologies.join(", "),
      isConfidential: project.isConfidential,
      publicUrl: project.publicUrl || "",
      imageUrl: project.imageUrl || "",
    });
  };

  // Handle Form submit (Create or Update)
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const techArray = formData.technologies
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "");

    try {
      await saveProject({
        id: editingId || undefined,
        title: formData.title,
        client: formData.client,
        summary: formData.summary,
        challenge: formData.challenge,
        solution: formData.solution,
        result: formData.result,
        technologies: techArray,
        isConfidential: formData.isConfidential,
        publicUrl: formData.publicUrl || undefined,
        imageUrl: formData.imageUrl || undefined,
      });

      setEditingId(null);
      setFormData({
        title: "",
        client: "",
        summary: "",
        challenge: "",
        solution: "",
        result: "",
        technologies: "",
        isConfidential: false,
        publicUrl: "",
        imageUrl: "",
      });

      setFormSuccess(true);
      setTimeout(() => setFormSuccess(false), 3000);
      fetchDbItems();
    } catch (err) {
      console.error(err);
      alert("Failed to submit project changes.");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      title: "",
      client: "",
      summary: "",
      challenge: "",
      solution: "",
      result: "",
      technologies: "",
      isConfidential: false,
      publicUrl: "",
      imageUrl: "",
    });
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete inquiry.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col justify-center items-center px-6 py-12 relative overflow-hidden engineering-grid">
        <div className="absolute inset-0 radial-glow-hero pointer-events-none z-0" />

        <Link
          to="/"
          className="absolute top-10 left-10 flex items-center space-x-2 text-text-secondary hover:text-text-primary text-xs font-semibold uppercase tracking-wider transition-colors z-10"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Exit Console</span>
        </Link>

        <Card className="w-full max-w-md p-8 border border-border-subtle bg-surface/60 backdrop-blur-md relative z-10 text-center">
          <div className="flex flex-col items-center space-y-6">
            <div
              className={`h-12 w-12 rounded-full flex items-center justify-center border transition-all ${
                authError
                  ? "bg-red-500/10 border-red-500/30 text-red-500"
                  : "bg-primary/10 border-primary/20 text-primary"
              }`}
            >
              <Lock className="h-5 w-5" />
            </div>

            <div className="space-y-1.5">
              <h1 className="text-xl font-bold text-text-primary tracking-tight">
                SimpuTech Guard Console
              </h1>
              <p className="text-xs text-text-secondary leading-relaxed">
                Authorized personnel only. Sign in with your administrative credentials.
              </p>
            </div>

            <form onSubmit={handleAuth} className="w-full space-y-4 text-left">
              {useSupabaseAuth && (
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="admin-email"
                    className="text-[10px] font-bold uppercase tracking-wider text-text-secondary"
                  >
                    Admin Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    placeholder="admin@getsimputech.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                  />
                </div>
              )}

              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-[10px] font-bold uppercase tracking-wider text-text-secondary"
                >
                  Password / Access Key
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter administrative password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg bg-background/50 border text-text-primary text-sm focus:outline-none focus:ring-1 transition-all ${
                    authError
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-border-subtle focus:border-primary focus:ring-primary/20"
                  }`}
                />
              </div>

              {authError && (
                <div className="flex items-center justify-center space-x-1.5 text-[11px] font-semibold text-red-400 text-center pt-1">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={authenticating}
                className="w-full gap-2"
              >
                <span>{authenticating ? "Authenticating..." : "Unlock Terminal"}</span>
                <Unlock className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary p-6 md:p-12 relative overflow-hidden flex flex-col">
      {/* Top Console Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-border-subtle pb-6 mb-10 w-full z-10 gap-4 text-left">
        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-text-primary flex items-center gap-2 tracking-tight">
              SimpuTech Admin Console
              <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            </h1>
            <p className="text-xs text-text-secondary">
              Managing case studies, partner leads & client inquiry logs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchDbItems}
            disabled={refreshing}
            className="gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Terminate Session
          </Button>
        </div>
      </div>

      {/* Main Admin Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10 flex-1">
        {/* Left Grid: Upload & Edit Form */}
        <div className="lg:col-span-5 w-full">
          <Card className="p-6 border border-border-subtle bg-surface/50">
            <h2 className="text-base font-bold text-text-primary uppercase tracking-wider mb-6 flex items-center gap-2 text-left">
              <Briefcase className="h-4 w-4 text-primary" />
              {editingId ? "Update Case Study" : "Upload Case Study"}
            </h2>

            {formSuccess && (
              <div className="p-3 mb-4 rounded-lg bg-success/10 border border-success/20 text-success text-xs font-semibold flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                <span>Project changes successfully compiled and synced!</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="title" className="text-[10px] font-bold text-text-secondary uppercase">
                    Project Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    required
                    placeholder="e.g. Sentinel API"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="client" className="text-[10px] font-bold text-text-secondary uppercase">
                    Client Name
                  </label>
                  <input
                    id="client"
                    type="text"
                    required
                    placeholder="e.g. Apex FinTech"
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="summary" className="text-[10px] font-bold text-text-secondary uppercase">
                  Brief Summary
                </label>
                <input
                  id="summary"
                  type="text"
                  required
                  placeholder="One sentence client summary"
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="challenge" className="text-[10px] font-bold text-text-secondary uppercase">
                  Challenge
                </label>
                <textarea
                  id="challenge"
                  required
                  rows={2}
                  placeholder="Describe the operational difficulties or targets"
                  value={formData.challenge}
                  onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="solution" className="text-[10px] font-bold text-text-secondary uppercase">
                  Solution
                </label>
                <textarea
                  id="solution"
                  required
                  rows={2}
                  placeholder="Explain the system architectures designed to solve it"
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="result" className="text-[10px] font-bold text-text-secondary uppercase">
                  Result Metrics
                </label>
                <input
                  id="result"
                  type="text"
                  required
                  placeholder="e.g. Slashed latency by 45%"
                  value={formData.result}
                  onChange={(e) => setFormData({ ...formData, result: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="techs" className="text-[10px] font-bold text-text-secondary uppercase">
                  Technologies (comma separated)
                </label>
                <input
                  id="techs"
                  type="text"
                  required
                  placeholder="e.g. React, Golang, Redis, Docker"
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              {!formData.isConfidential && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor="image" className="text-[10px] font-bold text-text-secondary uppercase">
                        Image URL{" "}
                        {uploadingImage && (
                          <span className="text-primary lowercase animate-pulse">(uploading...)</span>
                        )}
                      </label>
                      <label
                        htmlFor="file-upload"
                        className="text-[9px] font-bold text-primary hover:underline cursor-pointer uppercase"
                      >
                        Upload File
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </div>
                    <input
                      id="image"
                      type="text"
                      placeholder="Image URL or upload file"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="public" className="text-[10px] font-bold text-text-secondary uppercase">
                      Public site link
                    </label>
                    <input
                      id="public"
                      type="text"
                      placeholder="https://..."
                      value={formData.publicUrl}
                      onChange={(e) => setFormData({ ...formData, publicUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2 pt-2 border-t border-border-subtle/50">
                <input
                  id="confidential"
                  type="checkbox"
                  checked={formData.isConfidential}
                  onChange={(e) => setFormData({ ...formData, isConfidential: e.target.checked })}
                  className="h-4 w-4 rounded bg-background border-border-subtle text-primary focus:ring-primary/20 accent-primary"
                />
                <label
                  htmlFor="confidential"
                  className="text-xs font-bold text-text-secondary uppercase tracking-wide cursor-pointer select-none"
                >
                  Mark project as Confidential (Sanitized Architecture Mode)
                </label>
              </div>

              <div className="flex items-center space-x-3 pt-4">
                <Button type="submit" variant="primary" size="md" className="flex-1 gap-1.5">
                  <Send className="h-4 w-4" />
                  <span>{editingId ? "Sync Changes" : "Create Entry"}</span>
                </Button>
                {editingId && (
                  <Button type="button" variant="outline" size="md" onClick={handleCancelEdit}>
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </Card>
        </div>

        {/* Right Grid: Project lists and Inquiries Logs */}
        <div className="lg:col-span-7 flex flex-col space-y-8 w-full">
          <Card className="p-6 border border-border-subtle bg-surface/50">
            <h2 className="text-base font-bold text-text-primary uppercase tracking-wider mb-6 flex items-center gap-2 text-left">
              <Eye className="h-4 w-4 text-secondary" />
              Active Projects Database ({projects.length})
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-subtle pb-2 text-text-secondary font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5">Project</th>
                    <th className="py-2.5">Client</th>
                    <th className="py-2.5">Visibility</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle/40">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-background/25">
                      <td className="py-3 font-semibold text-text-primary">{p.title}</td>
                      <td className="py-3 text-text-secondary">{p.client}</td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                            p.isConfidential
                              ? "bg-secondary/15 text-secondary border border-secondary/20"
                              : "bg-primary/15 text-primary border border-primary/20"
                          }`}
                        >
                          {p.isConfidential ? "Confidential" : "Public"}
                        </span>
                      </td>
                      <td className="py-3 text-right space-x-2">
                        <button
                          onClick={() => handleEditClick(p)}
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-background/50 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(p.id)}
                          className="p-1.5 text-text-secondary hover:text-red-500 hover:bg-background/50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-text-secondary/40 font-mono">
                        No projects registered.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Contact Inquiries logs */}
          <Card className="p-6 border border-border-subtle bg-surface/50">
            <h2 className="text-base font-bold text-text-primary uppercase tracking-wider mb-6 flex items-center gap-2 text-left">
              <Mail className="h-4 w-4 text-success" />
              Client & Partner Inquiry Logs ({inquiries.length})
            </h2>

            <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-xl bg-background/50 border border-border-subtle/50 text-left space-y-3 relative group"
                >
                  <button
                    onClick={() => handleDeleteInquiry(inq.id)}
                    className="absolute top-4 right-4 p-1.5 text-text-secondary hover:text-red-500 hover:bg-surface rounded-lg opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    title="Delete message"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 pr-8 text-[10px] text-text-secondary/60">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-text-primary text-sm">{inq.fullName}</span>
                      {inq.inquiryType && (
                        <span className="px-2 py-0.5 rounded bg-primary/15 text-primary border border-primary/25 text-[10px] font-semibold">
                          {inq.inquiryType}
                        </span>
                      )}
                    </div>
                    <span>{new Date(inq.date).toLocaleString()}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-text-secondary bg-surface/30 p-2.5 rounded-lg">
                    <div>
                      <span className="text-[9px] font-bold text-text-primary uppercase block">Company</span>
                      {inq.company || "N/A"}
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-text-primary uppercase block">Email</span>
                      <a href={`mailto:${inq.email}`} className="text-primary hover:underline">
                        {inq.email}
                      </a>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-text-primary uppercase block">
                        Budget / Timeline
                      </span>
                      {inq.budget || "Unspecified"} • {inq.timeline || "Flexible"}
                    </div>
                  </div>

                  <p className="text-xs text-text-secondary leading-relaxed bg-background/40 p-3 rounded-lg border border-border-subtle/30 font-mono">
                    {inq.message}
                  </p>
                </div>
              ))}
              {inquiries.length === 0 && (
                <div className="py-6 text-center text-text-secondary/40 font-mono text-xs border border-dashed border-border-subtle/50 rounded-xl">
                  No client or partner inquiries logged yet.
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
