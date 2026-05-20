import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import {
  getLeads,
  createLead,
  deleteLead,
  updateLead,
  getSingleLead,
} from "../services/leadService";

const DashboardPage = () => {

  // DARK MODE

  const [darkMode, setDarkMode] =
    useState(false);

  // LEADS

  const [leads, setLeads] = useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  // FILTERS

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [source, setSource] =
    useState("");

  // PAGINATION

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  // CREATE / UPDATE

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [leadStatus, setLeadStatus] =
    useState("New");

  const [leadSource, setLeadSource] =
    useState("Website");

  const [editingId, setEditingId] =
    useState<string | null>(null);

  // SINGLE LEAD

  const [selectedLead, setSelectedLead] =
    useState<any>(null);


  // FETCH LEADS

  const fetchLeads = async () => {

    try {

      setLoading(true);

      const data = await getLeads(
        search,
        status,
        source,
        page
      );

      setLeads(data.data);

      setTotalPages(data.totalPages);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch leads"
      );

    } finally {

      setLoading(false);
    }
  };


  useEffect(() => {

    fetchLeads();

  }, [search, status, source, page]);


  // CREATE / UPDATE

  const handleCreateLead = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      if (editingId) {

        await updateLead(
          editingId,
          {
            name,
            email,
            status: leadStatus,
            source: leadSource,
          }
        );

        toast.success(
          "Lead updated"
        );

        setEditingId(null);

      } else {

        await createLead({
          name,
          email,
          status: leadStatus,
          source: leadSource,
        });

        toast.success(
          "Lead created"
        );
      }

      setName("");

      setEmail("");

      setLeadStatus("New");

      setLeadSource("Website");

      fetchLeads();

    } catch (error) {

      console.log(error);

      toast.error(
        "Operation failed"
      );
    }
  };


  // EDIT

  const handleEditLead = (
    lead: any
  ) => {

    setEditingId(lead._id);

    setName(lead.name);

    setEmail(lead.email);

    setLeadStatus(lead.status);

    setLeadSource(lead.source);
  };


  // VIEW SINGLE

  const handleViewLead = async (
    id: string
  ) => {

    try {

      const data =
        await getSingleLead(id);

      setSelectedLead(data.lead);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch lead"
      );
    }
  };


  // DELETE

  const handleDeleteLead = async (
    id: string
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete this lead?"
      );

    if (!confirmDelete) return;

    try {

      await deleteLead(id);

      toast.success(
        "Lead deleted"
      );

      fetchLeads();

    } catch (error) {

      console.log(error);

      toast.error(
        "Delete failed"
      );
    }
  };


  // CLEAR FILTERS

  const clearFilters = () => {

    setSearch("");

    setStatus("");

    setSource("");
  };


  // LOGOUT

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    window.location.href = "/";
  };


  return (

    <div
      className={`min-h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >

      <div className="max-w-7xl mx-auto p-6">

        {/* HEADER */}

        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 mb-8 shadow-2xl">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <div>

              <h1 className="text-4xl font-bold text-white mb-2">
                Leads Dashboard
              </h1>

              <p className="text-gray-200">
                Manage your leads professionally
              </p>

            </div>

            <div className="flex gap-3">

              <button
                onClick={() =>
                  setDarkMode(!darkMode)
                }
                className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
              >
                {darkMode
                  ? "☀ Light"
                  : "🌙 Dark"}
              </button>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-5 py-2 rounded-xl font-semibold hover:bg-red-600 transition"
              >
                Logout
              </button>

            </div>

          </div>

        </div>


        {/* FILTER SECTION */}

        <div
          className={`p-6 rounded-3xl shadow-xl mb-8 ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-bold">
              Filters
            </h2>

            <div className="flex gap-3">

              <button
                onClick={fetchLeads}
                className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
              >
                Apply Filters
              </button>

              <button
                onClick={clearFilters}
                className="bg-gray-500 text-white px-4 py-2 rounded-xl hover:bg-gray-600"
              >
                Remove Filters
              </button>

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Search leads..."
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <select
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >
              <option value="">
                All Status
              </option>
              <option value="New">
                New
              </option>
              <option value="Contacted">
                Contacted
              </option>
              <option value="Qualified">
                Qualified
              </option>
              <option value="Lost">
                Lost
              </option>
            </select>

            <select
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={source}
              onChange={(e) =>
                setSource(e.target.value)
              }
            >
              <option value="">
                All Sources
              </option>
              <option value="Website">
                Website
              </option>
              <option value="Instagram">
                Instagram
              </option>
              <option value="Referral">
                Referral
              </option>
            </select>

          </div>

        </div>


        {/* CREATE LEAD */}

        <div
          className={`p-6 rounded-3xl shadow-xl mb-8 ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >

          <h2 className="text-2xl font-bold mb-5">

            {editingId
              ? "Update Lead"
              : "Create Lead"}

          </h2>

          <form
            onSubmit={handleCreateLead}
            className="grid grid-cols-1 md:grid-cols-5 gap-4"
          >

            <input
              type="text"
              placeholder="Name"
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

            <select
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={leadStatus}
              onChange={(e) =>
                setLeadStatus(
                  e.target.value
                )
              }
            >
              <option value="New">
                New
              </option>
              <option value="Contacted">
                Contacted
              </option>
              <option value="Qualified">
                Qualified
              </option>
              <option value="Lost">
                Lost
              </option>
            </select>

            <select
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white"
              }`}
              value={leadSource}
              onChange={(e) =>
                setLeadSource(
                  e.target.value
                )
              }
            >
              <option value="Website">
                Website
              </option>
              <option value="Instagram">
                Instagram
              </option>
              <option value="Referral">
                Referral
              </option>
            </select>

            <button
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:scale-105 transition"
            >
              {editingId
                ? "Update"
                : "Create"}
            </button>

          </form>

        </div>


        {/* TABLE */}

        <div
          className={`rounded-3xl overflow-hidden shadow-2xl ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >

          {loading ? (

            <div className="p-10 text-center">
              Loading...
            </div>

          ) : leads.length === 0 ? (

            <div className="p-10 text-center">
              No Leads Found
            </div>

          ) : (

            <table className="w-full">

              <thead className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">

                <tr>

                  <th className="p-4 text-left">
                    Name
                  </th>

                  <th className="p-4 text-left">
                    Email
                  </th>

                  <th className="p-4 text-left">
                    Status
                  </th>

                  <th className="p-4 text-left">
                    Source
                  </th>

                  <th className="p-4 text-left">
                    Created
                  </th>

                  <th className="p-4 text-left">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {leads.map((lead) => (

                  <tr
                    key={lead._id}
                    className={`border-b hover:bg-opacity-50 transition ${
                      darkMode
                        ? "hover:bg-gray-700 border-gray-700"
                        : "hover:bg-gray-100"
                    }`}
                  >

                    <td className="p-4">
                      {lead.name}
                    </td>

                    <td className="p-4">
                      {lead.email}
                    </td>

                    <td className="p-4">
                      {lead.status}
                    </td>

                    <td className="p-4">
                      {lead.source}
                    </td>

                    <td className="p-4">
                      {new Date(
                        lead.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="p-4 flex gap-2">

                      <button
                        onClick={() =>
                          handleViewLead(
                            lead._id
                          )
                        }
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          handleEditLead(
                            lead
                          )
                        }
                        className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDeleteLead(
                            lead._id
                          )
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          )}

        </div>


        {/* PAGINATION */}

        <div className="flex justify-center items-center gap-4 mt-8">

          <button
            disabled={page === 1}
            onClick={() =>
              setPage(page - 1)
            }
            className="bg-gray-700 text-white px-5 py-2 rounded-xl disabled:opacity-50"
          >
            Previous
          </button>

          <span className="font-semibold">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() =>
              setPage(page + 1)
            }
            className="bg-gray-700 text-white px-5 py-2 rounded-xl disabled:opacity-50"
          >
            Next
          </button>

        </div>


        {/* VIEW MODAL */}

        {selectedLead && (

          <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">

            <div
              className={`p-8 rounded-3xl w-full max-w-md shadow-2xl ${
                darkMode
                  ? "bg-gray-800 text-white"
                  : "bg-white"
              }`}
            >

              <h2 className="text-3xl font-bold mb-6">
                Lead Details
              </h2>

              <div className="space-y-4">

                <p>
                  <strong>Name:</strong>
                  {" "}
                  {selectedLead.name}
                </p>

                <p>
                  <strong>Email:</strong>
                  {" "}
                  {selectedLead.email}
                </p>

                <p>
                  <strong>Status:</strong>
                  {" "}
                  {selectedLead.status}
                </p>

                <p>
                  <strong>Source:</strong>
                  {" "}
                  {selectedLead.source}
                </p>

                <p>
                  <strong>Created:</strong>
                  {" "}
                  {new Date(
                    selectedLead.createdAt
                  ).toLocaleString()}
                </p>

              </div>

              <button
                onClick={() =>
                  setSelectedLead(null)
                }
                className="mt-6 w-full bg-black text-white py-3 rounded-xl"
              >
                Close
              </button>

            </div>

          </div>

        )}

      </div>

    </div>
  );
};

export default DashboardPage;