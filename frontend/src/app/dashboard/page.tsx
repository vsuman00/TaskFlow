"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { taskAPI, Task } from "@/services/api";

export default function DashboardPage() {
  const { user, token, isLoading: authLoading, logout } = useAuth();
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"pending" | "in-progress" | "completed">(
    "pending",
  );

  const fetchTasks = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const response = await taskAPI.getAll(token, {
        status: filter || undefined,
        search: search || undefined,
      });
      setTasks(response.data || []);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setIsLoading(false);
    }
  }, [token, filter, search]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token, filter, fetchTasks]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (token) fetchTasks();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, token, fetchTasks]);

  const openCreateModal = () => {
    setEditingTask(null);
    setTitle("");
    setDescription("");
    setStatus("pending");
    setShowModal(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || "");
    setStatus(task.status);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      if (editingTask) {
        await taskAPI.update(token, editingTask._id, {
          title,
          description,
          status,
        });
      } else {
        await taskAPI.create(token, { title, description, status });
      }
      setShowModal(false);
      fetchTasks();
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm("Delete this task?")) return;
    try {
      await taskAPI.delete(token, id);
      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  const handleStatusChange = async (
    task: Task,
    newStatus: "pending" | "in-progress" | "completed",
  ) => {
    if (!token) return;
    try {
      await taskAPI.update(token, task._id, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  if (authLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-deep)" }}
      >
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{
            borderColor: "var(--accent)",
            borderTopColor: "transparent",
          }}
        />
      </div>
    );
  }

  const statusColors = {
    pending: {
      bg: "rgba(251, 191, 36, 0.15)",
      text: "#fbbf24",
      border: "rgba(251, 191, 36, 0.3)",
    },
    "in-progress": {
      bg: "rgba(59, 130, 246, 0.15)",
      text: "#3b82f6",
      border: "rgba(59, 130, 246, 0.3)",
    },
    completed: {
      bg: "rgba(34, 197, 94, 0.15)",
      text: "#22c55e",
      border: "rgba(34, 197, 94, 0.3)",
    },
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-deep)" }}>
      {/* Header */}
      <header
        className="border-b"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-surface)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold hover:opacity-80 transition-opacity"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Task<span style={{ color: "var(--accent)" }}>Flow</span>
          </Link>
          <div className="flex items-center gap-4">
            <span style={{ color: "var(--text-secondary)" }}>{user?.name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg text-sm transition-all hover:opacity-80"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--text-secondary)",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-3xl font-bold mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your Tasks
            </h2>
            <p style={{ color: "var(--text-secondary)" }}>
              {tasks.length} task{tasks.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <button
            onClick={openCreateModal}
            className="px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
            style={{ background: "var(--accent)", color: "var(--bg-deep)" }}
          >
            + New Task
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg transition-all"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 rounded-lg cursor-pointer"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Task grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div
              className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
              style={{
                borderColor: "var(--accent)",
                borderTopColor: "transparent",
              }}
            />
          </div>
        ) : tasks.length === 0 ? (
          <div
            className="text-center py-16 rounded-xl"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
            }}
          >
            <p
              className="text-xl mb-2"
              style={{ color: "var(--text-secondary)" }}
            >
              No tasks found
            </p>
            <p style={{ color: "var(--text-muted)" }}>
              Create your first task to get started
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {tasks.map((task, i) => (
              <div
                key={task._id}
                className="p-5 rounded-xl transition-all hover:scale-[1.01] animate-slide-up"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                  animationDelay: `${i * 50}ms`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3
                      className="text-lg font-semibold mb-1"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {task.title}
                    </h3>
                    {task.description && (
                      <p
                        className="mb-3"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {task.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 flex-wrap">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(
                            task,
                            e.target.value as
                              | "pending"
                              | "in-progress"
                              | "completed",
                          )
                        }
                        className="px-3 py-1 rounded-full text-sm font-medium cursor-pointer"
                        style={{
                          background: statusColors[task.status].bg,
                          color: statusColors[task.status].text,
                          border: `1px solid ${statusColors[task.status].border}`,
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                      <span
                        className="text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {new Date(task.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(task)}
                      className="p-2 rounded-lg transition-all hover:opacity-80"
                      style={{ background: "var(--bg-elevated)" }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(task._id)}
                      className="p-2 rounded-lg transition-all hover:opacity-80"
                      style={{ background: "rgba(239, 68, 68, 0.15)" }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
          <div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: "rgba(0, 0, 0, 0.7)" }}
            onClick={() => setShowModal(false)}
          />
          <div
            className="relative w-full max-w-md p-6 rounded-xl animate-slide-up"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
            }}
          >
            <h3
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {editingTask ? "Edit Task" : "New Task"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg"
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  placeholder="Task title"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg resize-none"
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  placeholder="Optional description"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(
                      e.target.value as "pending" | "in-progress" | "completed",
                    )
                  }
                  className="w-full px-4 py-3 rounded-lg cursor-pointer"
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-lg font-medium transition-all"
                  style={{
                    background: "var(--bg-elevated)",
                    color: "var(--text-secondary)",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-lg font-semibold transition-all hover:opacity-90"
                  style={{
                    background: "var(--accent)",
                    color: "var(--bg-deep)",
                  }}
                >
                  {editingTask ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
