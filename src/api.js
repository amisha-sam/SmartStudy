import {
  mockFetchUsers,
  mockCreateUser,
  mockFetchPlans,
  mockCreatePlan,
  mockDeletePlan,
  mockFetchNotesByUser,
  mockCreateNote,
  mockDeleteNoteById,
  mockFetchTasksByUser,
  mockCreateTask,
  mockUpdateTaskProgress,
  mockDeleteTaskById
} from "./mockBackend.js";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
let useMockBackend = false;

async function fetchJson(path, options = {}) {
  const url = `${apiBaseUrl}${path}`;
  try {
    const resp = await fetch(url, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      throw new Error(`${resp.status} ${resp.statusText} → ${text}`);
    }
    // Try JSON, allow empty body
    const contentType = resp.headers.get("content-type") || "";
    if (contentType.includes("application/json")) return resp.json();
    return null;
  } catch (error) {
    console.warn(`Backend not available, using mock data: ${error.message}`);
    useMockBackend = true;
    throw error;
  }
}

// Test backend connectivity
export const testBackend = async () => {
  try {
    await fetchJson("/users");
    return true;
  } catch (error) {
    console.error("Backend connectivity test failed:", error.message);
    return false;
  }
};

// Resolve a user id for API calls (from localStorage or env or fallback 1)
export const getCurrentUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem("smartstudyUser"));
    if (user?.id) return user.id;
    if (user?.userId) return user.userId;
  } catch {}
  const envId = import.meta.env.VITE_DEMO_USER_ID;
  return envId ? Number(envId) : 1;
};

// Normalize server plan shape → client shape
const normalizePlan = (plan) => {
  if (!plan) return plan;
  const id = plan.id ?? plan.planId ?? plan._id ?? plan.uuid ?? plan.pk;
  return {
    id,
    subject: plan.subject,
    startDate: plan.startDate,
    examDate: plan.examDate,
    hoursPerDay: plan.hoursPerDay,
    priority: plan.priority,
    topics: plan.topics,
    daysLeft: plan.daysLeft,
  };
};

// Plans API
export const fetchPlans = async () => {
  try {
    const data = await fetchJson("/plans");
    const plans = Array.isArray(data) ? data : data?.content || [];
    return plans.map(normalizePlan);
  } catch (error) {
    console.log("Backend not available, using mock plans");
    return await mockFetchPlans();
  }
};

export const createPlan = async (plan) => {
  try {
    const data = await fetchJson("/plans", { method: "POST", body: JSON.stringify(plan) });
    return normalizePlan(data);
  } catch (error) {
    console.log("Backend not available, using mock create plan");
    return await mockCreatePlan(plan);
  }
};

export const deletePlan = async (id) => {
  try {
    await fetchJson(`/plans/${id}`, { method: "DELETE" });
  } catch (error) {
    console.log("Backend not available, using mock delete plan");
    return await mockDeletePlan(id);
  }
};

// Notes API
export const fetchNotesByUser = async (userId) => {
  try {
    const data = await fetchJson(`/notes/user/${userId}`);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.log("Backend not available, using mock notes");
    return await mockFetchNotesByUser(userId);
  }
};

export const createNote = async (note) => {
  try {
    return await fetchJson("/notes", { method: "POST", body: JSON.stringify(note) });
  } catch (error) {
    console.log("Backend not available, using mock create note");
    return await mockCreateNote(note);
  }
};

export const deleteNoteById = async (id) => {
  try {
    await fetchJson(`/notes/${id}`, { method: "DELETE" });
  } catch (error) {
    console.log("Backend not available, using mock delete note");
    return await mockDeleteNoteById(id);
  }
};

// Tasks API
export const fetchTasksByUser = async (userId) => {
  try {
    const data = await fetchJson(`/tasks/user/${userId}`);
    return (Array.isArray(data) ? data : []).map(t => ({
      id: t.id,
      name: t.taskName,
      progress: t.progress ?? 0,
    }));
  } catch (error) {
    console.log("Backend not available, using mock tasks");
    return await mockFetchTasksByUser(userId);
  }
};

export const createTask = async (task) => {
  try {
    const data = await fetchJson("/tasks", { method: "POST", body: JSON.stringify(task) });
    return { id: data.id, name: data.taskName, progress: data.progress ?? 0 };
  } catch (error) {
    console.log("Backend not available, using mock create task");
    return await mockCreateTask(task);
  }
};

export const updateTaskProgress = async (id, progress) => {
  try {
    const data = await fetchJson(`/tasks/${id}`, { method: "PUT", body: JSON.stringify({ progress }) });
    return { id: data.id, name: data.taskName, progress: data.progress ?? progress };
  } catch (error) {
    console.log("Backend not available, using mock update task");
    return await mockUpdateTaskProgress(id, progress);
  }
};

export const deleteTaskById = async (id) => {
  try {
    await fetchJson(`/tasks/${id}`, { method: "DELETE" });
  } catch (error) {
    console.log("Backend not available, using mock delete task");
    return await mockDeleteTaskById(id);
  }
};

// Users API (for signup/login)
export const fetchUsers = async () => {
  try {
    const data = await fetchJson("/users");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.log("Backend not available, using mock users");
    return await mockFetchUsers();
  }
};

export const createUser = async (user) => {
  // expected: { username, email, password, role }
  try {
    return await fetchJson("/users", { method: "POST", body: JSON.stringify(user) });
  } catch (error) {
    console.log("Backend not available, using mock create user");
    return await mockCreateUser(user);
  }
};


