import { CSVLink } from "react-csv";
import {
  useEffect,
  useState,
} from "react";

import API from "../services/api";

import { Lead } from "../types/lead";

const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);

function Leads() {
  const [leads, setLeads] = useState<
    Lead[]
  >([]);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      status: "New",
      source: "Website",
    });
    
    const [search, setSearch] =
      useState("");
    const [debouncedSearch, setDebouncedSearch] =
      useState("");
    const [statusFilter, setStatusFilter] =
      useState("");
    const [page, setPage] =
      useState(1);

    const [totalPages, setTotalPages] =
      useState(1);
    const [sourceFilter, setSourceFilter] =
      useState("");
    const [editingLeadId, setEditingLeadId] =
  useState("");
    const [loading, setLoading] =
  useState(false);
    const [editingStatus, setEditingStatus] =
      useState("");
    const fetchLeads = async () => {
    try {
      const response =
        await API.get(
          `/leads?page=${page}&search=${debouncedSearch}&status=${statusFilter}&source=${sourceFilter}&sort=${sortBy}`
        );

      setLeads(response.data.leads);
      setTotalPages(
        response.data.pagination.pages
      );
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 500);

  return () =>
    clearTimeout(timer);
}, [search]);
  useEffect(() => {
  fetchLeads();
}, [
  page,
  debouncedSearch,
  statusFilter,
  sourceFilter,
]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      await API.post(
        "/leads",
        formData
      );

      setFormData({
        name: "",
        email: "",
        status: "New",
        source: "Website",
      });

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (
  id: string
) => {
  try {
    await API.delete(
      `/leads/${id}`
    );

    fetchLeads();
  } catch (error) {
    console.log(error);
  }
};
  const handleUpdateStatus = async (
  id: string
) => {
  try {
    await API.put(
      `/leads/${id}`,
      {
        status: editingStatus,
      }
    );

    setEditingLeadId("");

    fetchLeads();
  } catch (error) {
    console.log(error);
  }
};
const [sortBy, setSortBy] = useState("latest");
  return (
    <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            Leads Management
          </h2>

          <CSVLink
            data={leads}
            filename="leads.csv"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
          >
            Export CSV
          </CSVLink>
        </div>
    {user.role === "admin" && (
      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-4 gap-4 mb-8"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 border border-gray-700"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 border border-gray-700"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 border border-gray-700"
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Lost</option>
        </select>

        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 border border-gray-700"
        >
          <option>Website</option>
          <option>Instagram</option>
          <option>Referral</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 p-3 rounded font-semibold md:col-span-4"
        >
          Create Lead
        </button>
      </form>
      )}

      <div className="grid md:grid-cols-4 gap-4 mb-6">
  <input
    type="text"
    placeholder="Search leads..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    className="p-3 rounded bg-gray-800 border border-gray-700"
  />

  <select
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(
        e.target.value
      )
    }
    className="p-3 rounded bg-gray-800 border border-gray-700"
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
    value={sourceFilter}
    onChange={(e) =>
      setSourceFilter(
        e.target.value
      )
    }
    className="p-3 rounded bg-gray-800 border border-gray-700"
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
  <select
  value={sortBy}
  onChange={(e) =>
    setSortBy(e.target.value)
  }
  className="p-3 rounded bg-gray-800 border border-gray-700"
>
  <option value="latest">
    Latest
  </option>

  <option value="oldest">
    Oldest
  </option>
</select>
</div>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-700">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-left">
                Source
              </th>

              <th className="p-3 text-left">
                Actions
              </th>

            </tr>
          </thead>
          
          <tbody>
  {loading ? (
  <tr>
    <td
      colSpan={5}
      className="text-center p-6 text-gray-400"
    >
      Loading leads...
    </td>
  </tr>
) : leads.length === 0 ? (
    <tr>
      <td
        colSpan={5}
        className="text-center p-6 text-gray-400"
      >
        No Leads Found
      </td>
    </tr>
  ) : (
    leads.map((lead) => (
      <tr
        key={lead._id}
        className="border-t border-gray-700"
      >
        <td className="p-3">
          {lead.name}
        </td>

        <td className="p-3">
          {lead.email}
        </td>

        <td className="p-3">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold
            ${
              lead.status === "New"
                ? "bg-blue-600"
                : lead.status === "Qualified"
                ? "bg-green-600"
                : lead.status === "Contacted"
                ? "bg-yellow-500 text-black"
                : "bg-red-600"
            }`}
          >
            {lead.status}
          </span>
        </td>

        <td className="p-3">
          {lead.source}
        </td>

        <td className="p-3 flex gap-2">
{user.role === "admin" && (
  <button
    onClick={() =>
      handleDelete(lead._id)
    }
    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
  >
    Delete
  </button>
)}

  {editingLeadId === lead._id ? (
    <>
      <select
        value={editingStatus}
        onChange={(e) =>
          setEditingStatus(
            e.target.value
          )
        }
        className="bg-gray-800 border border-gray-700 rounded px-2"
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

      <button
        onClick={() =>
          handleUpdateStatus(
            lead._id
          )
        }
        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
      >
        Save
      </button>
    </>
  ) : (
  <>
    {user.role === "admin" && (
      <button
      onClick={() => {
        setEditingLeadId(
          lead._id
        );

        setEditingStatus(
          lead.status
        );
      }}
      className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded"
    >
      Edit
    </button>
    )}
  </>
  )}
</td>
      </tr>
    ))
  )}
</tbody>
        </table>
      </div>
      <div className="flex justify-center gap-4 mt-6">
  <button
    disabled={page === 1}
    onClick={() =>
      setPage(page - 1)
    }
    className="bg-gray-800 px-4 py-2 rounded disabled:opacity-50"
  >
    Previous
  </button>

  <span className="flex items-center">
    Page {page} of {totalPages}
  </span>

  <button
    disabled={page === totalPages}
    onClick={() =>
      setPage(page + 1)
    }
    className="bg-gray-800 px-4 py-2 rounded disabled:opacity-50"
  >
    Next
  </button>
</div>
    </div>
  );
}

export default Leads;