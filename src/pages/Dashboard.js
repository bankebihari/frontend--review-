import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Logout function
  const logout = async () => {
    try {
      await api.post("/auth/logout"); // clears refresh cookie
      localStorage.removeItem("token");
    } catch (e) {
      console.error("Logout failed:", e);
    }
    navigate("/login", { replace: true });
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (!/\.ics$/i.test(selectedFile.name)) {
      alert("Only .py files are allowed!");
      e.target.value = null;
      return;
    }

    setFile(selectedFile);
  };

  // Handle file upload
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      // 🔹 Backend API is commented for now, will enable later
      const res = await api.post("/user/event/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // 🔹 Instead, simulate successful upload by saving JSON locally
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileContent = event.target.result;
        const jsonData = {
          filename: file.name,
          content: fileContent,
        };

        // Trigger browser download of JSON
        const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = file.name.replace(/\.ics$/i, ".json");
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        alert("File uploaded successfully (saved as JSON)!");
        setFile(null);
      };

      reader.readAsText(file);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("File upload failed!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>

      <div className="mt-4">
        <input type="file" accept=".ics" onChange={handleFileChange} />
        <button
          className="btn btn-primary ms-2"
          onClick={handleUpload}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload File"}
        </button>
      </div>

      <button className="btn btn-danger mt-4" onClick={logout}>
        Logout
      </button>
    </div>
  );
}
