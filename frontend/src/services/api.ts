const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface ApiOptions {
  method?: string;
  body?: unknown;
  token?: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Array<{ msg: string }>;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export async function api<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<ApiResponse<T>> {
  const { method = "GET", body, token } = options;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Auth API
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api<{ user: { id: string; name: string; email: string }; token: string }>(
      "/auth/register",
      { method: "POST", body: data },
    ),

  login: (data: { email: string; password: string }) =>
    api<{ user: { id: string; name: string; email: string }; token: string }>(
      "/auth/login",
      { method: "POST", body: data },
    ),
};

// User API
export const userAPI = {
  getProfile: (token: string) =>
    api<{ id: string; name: string; email: string; createdAt: string }>(
      "/user/profile",
      { token },
    ),

  updateProfile: (token: string, data: { name: string }) =>
    api<{ id: string; name: string; email: string; createdAt: string }>(
      "/user/profile",
      { method: "PUT", body: data, token },
    ),
};

// Task API
export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  createdAt: string;
  updatedAt: string;
}

export const taskAPI = {
  getAll: (
    token: string,
    params?: { status?: string; search?: string; page?: number },
  ) => {
    const query = new URLSearchParams();
    if (params?.status) query.append("status", params.status);
    if (params?.search) query.append("search", params.search);
    if (params?.page) query.append("page", params.page.toString());

    return api<Task[]>(`/tasks?${query.toString()}`, { token });
  },

  create: (
    token: string,
    data: { title: string; description?: string; status?: string },
  ) => api<Task>("/tasks", { method: "POST", body: data, token }),

  update: (
    token: string,
    id: string,
    data: Partial<{ title: string; description: string; status: string }>,
  ) => api<Task>(`/tasks/${id}`, { method: "PUT", body: data, token }),

  delete: (token: string, id: string) =>
    api<{ message: string }>(`/tasks/${id}`, { method: "DELETE", token }),
};
