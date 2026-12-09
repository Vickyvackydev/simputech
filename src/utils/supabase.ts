import { createClient } from "@supabase/supabase-js";

// Types
export interface Project {
  id: string;
  title: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  technologies: string[];
  isConfidential: boolean;
  publicUrl?: string;
  imageUrl?: string;
}

export interface Inquiry {
  id: string;
  fullName: string;
  company?: string;
  email: string;
  inquiryType?: string;
  message: string;
  budget?: string;
  timeline?: string;
  date: string;
}

// Initial Seed Data (Used for instant fallback preview)
export const SEED_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Sentinel API Gateway & Auth Pipeline",
    client: "FinTech Global",
    summary: "Distributed high-throughput microservice gateway handling over 10M+ daily secure transactions.",
    challenge: "Legacy authentication bottlenecks caused latency spikes exceeding 1,200ms during peak financial trading hours.",
    solution: "Architected a zero-trust OAuth2/JWT edge gateway in Golang with Redis cluster caching and rate limiting.",
    result: "Reduced average API latency to under 38ms while handling 4x traffic bursts with zero downtime.",
    technologies: ["React", "Golang", "Redis", "Docker", "PostgreSQL", "Kubernetes"],
    isConfidential: false,
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "proj-2",
    title: "Nexus Logistics Tracking Engine",
    client: "Apex Freight Corp",
    summary: "Real-time geolocation telemetry and automated dispatch system for global container fleets.",
    challenge: "Manual dispatching led to 22% delayed shipping routes and poor visibility into cross-border freight.",
    solution: "Built a WebSockets-enabled telemetry grid processing vehicle GPS feeds with dynamic route optimization algorithms.",
    result: "Cut fuel overheads by 18% and improved on-time delivery metrics to 99.4% cross-region.",
    technologies: ["React", "TypeScript", "Node.js", "Leaflet", "WebSockets", "TailwindCSS"],
    isConfidential: false,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "proj-3",
    title: "Secure HealthRecords Interoperability Core",
    client: "Confidential Healthcare Network",
    summary: "HIPAA-compliant encrypted patient record synchronization platform for private medical networks.",
    challenge: "Siloed legacy electronic health record systems prevented instant emergency medical file synchronization.",
    solution: "Designed an end-to-end encrypted HL7/FHIR data pipeline with automated field anonymization.",
    result: "Engineered sub-second record access across 45 regional hospitals under strict compliance.",
    technologies: ["React", "Python", "FastAPI", "PostgreSQL", "AES-256 Encryption"],
    isConfidential: true,
  },
];

export const SEED_INQUIRIES: Inquiry[] = [
  {
    id: "inq-1",
    fullName: "Marcus Vance",
    company: "Vance Technologies",
    email: "marcus@vancetech.io",
    inquiryType: "Agency / Co-Delivery Partnership",
    message: "We are looking to re-architect our cloud infrastructure and would love to discuss an engineering partnership.",
    budget: "$25,000 - $50,000",
    timeline: "2-3 Months",
    date: new Date().toISOString(),
  },
];

// Read Environment Variables (No insecure hardcoded default passcode)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
export const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || "";

// Optional External Links (Cal.com / Calendly & Socials)
export const BOOKING_URL = import.meta.env.VITE_BOOKING_URL || "";
export const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL || "https://www.linkedin.com/company/simputech";
export const GITHUB_URL = import.meta.env.VITE_GITHUB_URL || "https://github.com/simputech";

// Create Supabase Client if env vars exist
export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

const STORAGE_KEY_PROJECTS = "simputech_projects_db";
const STORAGE_KEY_INQUIRIES = "simputech_inquiries_db";

// Helper: Sanitize legacy seed URLs if cached in localStorage
const sanitizeProjects = (projects: Project[]): Project[] =>
  projects.map((p) => ({
    ...p,
    publicUrl: p.publicUrl === "https://example.com" ? undefined : p.publicUrl,
  }));

// Helper: Get projects from localStorage or default seed
const getLocalProjects = (): Project[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PROJECTS);
    if (data) return sanitizeProjects(JSON.parse(data));
  } catch (e) {
    console.error("Error loading local projects", e);
  }
  localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(SEED_PROJECTS));
  return SEED_PROJECTS;
};

// Helper: Save local projects
const setLocalProjects = (projects: Project[]) => {
  try {
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
  } catch (e) {
    console.error("Error writing local projects", e);
  }
};

// Helper: Get inquiries local
const getLocalInquiries = (): Inquiry[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_INQUIRIES);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error("Error loading local inquiries", e);
  }
  localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(SEED_INQUIRIES));
  return SEED_INQUIRIES;
};

const setLocalInquiries = (inquiries: Inquiry[]) => {
  try {
    localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(inquiries));
  } catch (e) {
    console.error("Error writing local inquiries", e);
  }
};

// --- API SERVICES ---

/**
 * Fetch all Case Study Projects
 */
export const getProjects = async (): Promise<Project[]> => {
  if (!supabase) {
    return getLocalProjects();
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return getLocalProjects();
    }

    return sanitizeProjects(
      data.map((item: Record<string, unknown>) => ({
        id: String(item.id),
        title: String(item.title || ""),
        client: String(item.client || ""),
        summary: String(item.summary || ""),
        challenge: String(item.challenge || ""),
        solution: String(item.solution || ""),
        result: String(item.result || ""),
        technologies: Array.isArray(item.technologies) ? (item.technologies as string[]) : [],
        isConfidential: Boolean(item.is_confidential ?? false),
        publicUrl: item.public_url ? String(item.public_url) : undefined,
        imageUrl: item.image_url ? String(item.image_url) : undefined,
      }))
    );
  } catch (err) {
    console.warn("Supabase connect failed, using local database fallback:", err);
    return getLocalProjects();
  }
};

/**
 * Save (Create or Update) a Project
 */
export const saveProject = async (
  project: Omit<Project, "id"> & { id?: string }
): Promise<Project> => {
  const newId = project.id || `proj-${Date.now()}`;
  const formattedProject: Project = {
    id: newId,
    title: project.title,
    client: project.client,
    summary: project.summary,
    challenge: project.challenge,
    solution: project.solution,
    result: project.result,
    technologies: project.technologies,
    isConfidential: project.isConfidential,
    publicUrl: project.publicUrl,
    imageUrl: project.imageUrl,
  };

  if (!supabase) {
    const current = getLocalProjects();
    const existingIdx = current.findIndex((p) => p.id === newId);
    let updated: Project[];
    if (existingIdx >= 0) {
      updated = [...current];
      updated[existingIdx] = formattedProject;
    } else {
      updated = [formattedProject, ...current];
    }
    setLocalProjects(updated);
    return formattedProject;
  }

  const dbRow = {
    id: newId.startsWith("proj-") ? undefined : newId,
    title: project.title,
    client: project.client,
    summary: project.summary,
    challenge: project.challenge,
    solution: project.solution,
    result: project.result,
    technologies: project.technologies,
    is_confidential: project.isConfidential,
    public_url: project.publicUrl || null,
    image_url: project.imageUrl || null,
  };

  const { data, error } = await supabase.from("projects").upsert(dbRow).select().single();

  if (error) {
    console.error("Supabase upsert error, saving locally:", error);
    const current = getLocalProjects();
    const updated = [formattedProject, ...current.filter((p) => p.id !== newId)];
    setLocalProjects(updated);
    return formattedProject;
  }

  return {
    id: data.id,
    title: data.title,
    client: data.client,
    summary: data.summary,
    challenge: data.challenge,
    solution: data.solution,
    result: data.result,
    technologies: data.technologies,
    isConfidential: data.is_confidential,
    publicUrl: data.public_url,
    imageUrl: data.image_url,
  };
};

/**
 * Delete a Project by ID
 */
export const deleteProject = async (id: string): Promise<boolean> => {
  if (!supabase) {
    const current = getLocalProjects();
    const updated = current.filter((p) => p.id !== id);
    setLocalProjects(updated);
    return true;
  }

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) {
    console.error("Error deleting from Supabase, removing locally:", error);
    const current = getLocalProjects();
    setLocalProjects(current.filter((p) => p.id !== id));
  }

  return true;
};

/**
 * Upload Project Screenshot to Supabase Storage or convert to Data URL
 */
export const uploadProjectImage = async (file: File): Promise<string> => {
  if (!supabase) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  try {
    const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const { error: uploadError } = await supabase.storage
      .from("project-images")
      .upload(fileName, file, { cacheControl: "3600", upsert: true });

    if (uploadError) {
      console.warn("Storage bucket upload failed, using Data URL fallback:", uploadError);
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    }

    const { data } = supabase.storage.from("project-images").getPublicUrl(fileName);
    return data.publicUrl;
  } catch (err) {
    console.error("Upload exception, using Data URL fallback", err);
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  }
};

/**
 * Fetch Inquiry Logs
 */
export const getInquiries = async (): Promise<Inquiry[]> => {
  if (!supabase) {
    return getLocalInquiries();
  }

  try {
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) return getLocalInquiries();

    return data.map((inq: Record<string, unknown>) => ({
      id: String(inq.id),
      fullName: String(inq.full_name || ""),
      company: inq.company ? String(inq.company) : undefined,
      email: String(inq.email || ""),
      inquiryType: inq.inquiry_type ? String(inq.inquiry_type) : undefined,
      message: String(inq.message || ""),
      budget: inq.budget ? String(inq.budget) : undefined,
      timeline: inq.timeline ? String(inq.timeline) : undefined,
      date: String(inq.created_at || new Date().toISOString()),
    }));
  } catch {
    return getLocalInquiries();
  }
};

/**
 * Submit Inquiry Log (Supports inquiry_type column with backward-compatible fallback)
 */
export const createInquiry = async (
  inquiry: Omit<Inquiry, "id" | "date">
): Promise<boolean> => {
  const newInquiry: Inquiry = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    date: new Date().toISOString(),
  };

  if (!supabase) {
    const current = getLocalInquiries();
    setLocalInquiries([newInquiry, ...current]);
    return true;
  }

  const basePayload = {
    full_name: inquiry.fullName,
    company: inquiry.company || null,
    email: inquiry.email,
    message: inquiry.inquiryType
      ? `[${inquiry.inquiryType}] ${inquiry.message}`
      : inquiry.message,
    budget: inquiry.budget || null,
    timeline: inquiry.timeline || null,
  };

  const { error } = await supabase.from("inquiries").insert({
    ...basePayload,
    message: inquiry.message,
    inquiry_type: inquiry.inquiryType || null,
  });

  if (error) {
    // Fallback if remote DB has not added inquiry_type column yet
    const { error: fallbackError } = await supabase.from("inquiries").insert(basePayload);
    if (fallbackError) {
      console.error("Failed to insert inquiry to Supabase, saving locally:", fallbackError);
      const current = getLocalInquiries();
      setLocalInquiries([newInquiry, ...current]);
    }
  }

  return true;
};

/**
 * Delete Inquiry Log
 */
export const deleteInquiry = async (id: string): Promise<boolean> => {
  if (!supabase) {
    const current = getLocalInquiries();
    setLocalInquiries(current.filter((i) => i.id !== id));
    return true;
  }

  const { error } = await supabase.from("inquiries").delete().eq("id", id);
  if (error) {
    const current = getLocalInquiries();
    setLocalInquiries(current.filter((i) => i.id !== id));
  }

  return true;
};
