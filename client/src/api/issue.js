import api from "./axios";

/*
|--------------------------------------------------------------------------
| Issue APIs
|--------------------------------------------------------------------------
*/

export const reportIssue = (formData) => {
  return api.post("/issues", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getAllIssues = (page = 1) => {
  return api.get(`/issues?page=${page}`);
};

export const getIssueById = (id) => {
  return api.get(`/issues/${id}`);
};

export const verifyIssue = (id) => {
  return api.patch(`/issues/${id}/verify`);
};

export const upvoteIssue = (id) => {
  return api.patch(`/issues/${id}/upvote`);
};

export const updateIssueStatus = (id, status) => {
  return api.patch(`/issues/${id}/status`, {
    status,
  });
};

export const deleteIssue = (id) => {
  return api.delete(`/issues/${id}`);
};