import api from "./axios";

export const reportIssue = async (formData) => {
  return await api.post("/issues/report", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getAllIssues = async () => {
  return await api.get("/issues");
};

export const getIssueById = async (id) => {
  return await api.get(`/issues/${id}`);
};

export const verifyIssue = async (id) => {
  return await api.patch(`/issues/${id}/verify`);
};

export const upvoteIssue = async (id) => {
  return await api.patch(`/issues/${id}/upvote`);
};