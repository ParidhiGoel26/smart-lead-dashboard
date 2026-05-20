import axios from "axios";

const API_URL =
  "http://localhost:5000/api/leads";


// GET LEADS

export const getLeads = async (
  search = "",
  status = "",
  source = "",
  page = 1
) => {

  const token =
    localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}?search=${search}&status=${status}&source=${source}&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


// GET SINGLE LEAD

export const getSingleLead = async (
  id: string
) => {

  const token =
    localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


// CREATE LEAD

export const createLead = async (
  leadData: any
) => {

  const token =
    localStorage.getItem("token");

  const response = await axios.post(
    API_URL,
    leadData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


// UPDATE LEAD

export const updateLead = async (
  id: string,
  leadData: any
) => {

  const token =
    localStorage.getItem("token");

  const response = await axios.put(
    `${API_URL}/${id}`,
    leadData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


// DELETE LEAD

export const deleteLead = async (
  id: string
) => {

  const token =
    localStorage.getItem("token");

  const response = await axios.delete(
    `${API_URL}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};