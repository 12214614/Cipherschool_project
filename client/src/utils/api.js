import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/projects",
});

export const saveProject = async (name, files) => {
  try {
    const res = await API.post("/save", { name, files });
    return res.data;
  } catch (err) {
    console.error("Error saving project:", err);
  }
};

export const loadProject = async (id) => {
  try {
    const res = await API.get(`/load/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error loading project:", err);
  }
};
