// Simple mock backend for development
// This provides mock data when the real backend is not available

const MOCK_USERS = [
  { id: 1, username: "demo", password: "demo", email: "demo@example.com" },
  { id: 2, username: "admin", password: "admin", email: "admin@example.com" },
  { id: 3, username: "test", password: "test", email: "test@example.com" }
];

const MOCK_PLANS = [
  {
    id: 1,
    subject: "Mathematics",
    startDate: "2025-01-01",
    examDate: "2025-06-15",
    hoursPerDay: 3,
    priority: "high",
    topics: ["Algebra", "Calculus", "Statistics"],
    daysLeft: 165
  },
  {
    id: 2,
    subject: "Physics",
    startDate: "2025-01-15",
    examDate: "2025-07-01",
    hoursPerDay: 2,
    priority: "medium",
    topics: ["Mechanics", "Thermodynamics", "Electromagnetism"],
    daysLeft: 167
  }
];

const MOCK_NOTES = [
  {
    id: 1,
    userId: 1,
    title: "Math Notes",
    content: "Important formulas and concepts",
    createdAt: "2025-01-01T10:00:00Z"
  }
];

const MOCK_TASKS = [
  {
    id: 1,
    userId: 1,
    taskName: "Complete Math Assignment",
    progress: 50
  },
  {
    id: 2,
    userId: 1,
    taskName: "Study Physics Chapter 5",
    progress: 25
  }
];

// Mock API functions
export const mockFetchUsers = async () => {
  console.log("Using mock backend - fetchUsers");
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_USERS), 100);
  });
};

export const mockCreateUser = async (userData) => {
  console.log("Using mock backend - createUser", userData);
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = {
        id: MOCK_USERS.length + 1,
        ...userData
      };
      MOCK_USERS.push(newUser);
      resolve(newUser);
    }, 100);
  });
};

export const mockFetchPlans = async () => {
  console.log("Using mock backend - fetchPlans");
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_PLANS), 100);
  });
};

export const mockCreatePlan = async (planData) => {
  console.log("Using mock backend - createPlan", planData);
  return new Promise((resolve) => {
    setTimeout(() => {
      const newPlan = {
        id: MOCK_PLANS.length + 1,
        ...planData
      };
      MOCK_PLANS.push(newPlan);
      resolve(newPlan);
    }, 100);
  });
};

export const mockDeletePlan = async (id) => {
  console.log("Using mock backend - deletePlan", id);
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = MOCK_PLANS.findIndex(plan => plan.id === id);
      if (index > -1) {
        MOCK_PLANS.splice(index, 1);
      }
      resolve();
    }, 100);
  });
};

export const mockFetchNotesByUser = async (userId) => {
  console.log("Using mock backend - fetchNotesByUser", userId);
  return new Promise((resolve) => {
    setTimeout(() => {
      const userNotes = MOCK_NOTES.filter(note => note.userId === userId);
      resolve(userNotes);
    }, 100);
  });
};

export const mockCreateNote = async (noteData) => {
  console.log("Using mock backend - createNote", noteData);
  return new Promise((resolve) => {
    setTimeout(() => {
      const newNote = {
        id: MOCK_NOTES.length + 1,
        ...noteData,
        createdAt: new Date().toISOString()
      };
      MOCK_NOTES.push(newNote);
      resolve(newNote);
    }, 100);
  });
};

export const mockDeleteNoteById = async (id) => {
  console.log("Using mock backend - deleteNoteById", id);
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = MOCK_NOTES.findIndex(note => note.id === id);
      if (index > -1) {
        MOCK_NOTES.splice(index, 1);
      }
      resolve();
    }, 100);
  });
};

export const mockFetchTasksByUser = async (userId) => {
  console.log("Using mock backend - fetchTasksByUser", userId);
  return new Promise((resolve) => {
    setTimeout(() => {
      const userTasks = MOCK_TASKS.filter(task => task.userId === userId);
      resolve(userTasks.map(t => ({
        id: t.id,
        name: t.taskName,
        progress: t.progress
      })));
    }, 100);
  });
};

export const mockCreateTask = async (taskData) => {
  console.log("Using mock backend - createTask", taskData);
  return new Promise((resolve) => {
    setTimeout(() => {
      const newTask = {
        id: MOCK_TASKS.length + 1,
        ...taskData
      };
      MOCK_TASKS.push(newTask);
      resolve({
        id: newTask.id,
        name: newTask.taskName,
        progress: newTask.progress
      });
    }, 100);
  });
};

export const mockUpdateTaskProgress = async (id, progress) => {
  console.log("Using mock backend - updateTaskProgress", id, progress);
  return new Promise((resolve) => {
    setTimeout(() => {
      const task = MOCK_TASKS.find(t => t.id === id);
      if (task) {
        task.progress = progress;
        resolve({
          id: task.id,
          name: task.taskName,
          progress: task.progress
        });
      }
      resolve(null);
    }, 100);
  });
};

export const mockDeleteTaskById = async (id) => {
  console.log("Using mock backend - deleteTaskById", id);
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = MOCK_TASKS.findIndex(task => task.id === id);
      if (index > -1) {
        MOCK_TASKS.splice(index, 1);
      }
      resolve();
    }, 100);
  });
};
