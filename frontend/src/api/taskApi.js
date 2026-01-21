import apiClient from "./apiClient";

export const fetchTasks = (params = {}) =>
  apiClient.get("/tasks", { params });

export const createTask = (data) =>
  apiClient.post("/tasks", data);

export const updateTask = (id, data) =>
  apiClient.put(`/tasks/${id}`, data);

export const deleteTask = (id) =>
  apiClient.delete(`/tasks/${id}`);
