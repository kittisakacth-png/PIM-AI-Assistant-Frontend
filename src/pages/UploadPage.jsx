import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/UploadPage.css";
const API =
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000";
export default function UploadPage() {

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
const [documents, setDocuments] =
useState([]);

const loadDocuments = async () => {

  try {

    const response =
  await axios.get(
    `${API}/documents`
  );

setDocuments(
  response.data
);

  } catch (error) {

    console.error(error);

  }

};

useEffect(() => {

  loadDocuments();

}, []);

const deleteDocument = async (id) => {

  const confirmDelete = window.confirm(
    "คุณต้องการลบเอกสารนี้ใช่หรือไม่?"
  );

  if (!confirmDelete) {
    return;
  }

  try {

    await axios.delete(
  `${API}/documents/${id}`
);

    loadDocuments();

    alert("✅ ลบเอกสารเรียบร้อย");

  } catch (error) {

    console.error(error);

    alert("❌ ลบเอกสารไม่สำเร็จ");

  }

};

const uploadFile = async () => {

    if (!file) {
      alert("กรุณาเลือกไฟล์ PDF");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file);

    try {

      setUploading(true);

      await axios.post(
               `${API}/upload-pdf`,
  formData
);

      setMessage(
        `✅ ${response.data.file} อัปโหลดเรียบร้อย`
      );
      loadDocuments();

    } catch (error) {

      console.error(error);

      setMessage("❌ Upload Failed");

    }

    setUploading(false);

  };

  return (

    <div className="dashboard">

      <div className="header">

        <h1>PIM AI Assistant</h1>

        <p>Admin Dashboard</p>

      </div>

      <div className="status-grid">

        <div className="card">
          <h3>🤖 AI</h3>
          <span className="online">
            Online
          </span>
        </div>

        <div className="card">
          <h3>🔥 Firestore</h3>
          <span className="online">
            Connected
          </span>
        </div>

        <div className="card">
          <h3>📄 Documents</h3>

<span>
{documents.length} Files
</span>
        </div>

      </div>

      <div className="upload-card">

        <h2>Upload Knowledge</h2>

        <input
  type="file"
  accept=".pdf"
  onChange={(e) =>
    setFile(
      e.target.files[0]
    )
  }
/>

{
  file && (
    <p>
      📄 Selected:
      <strong> {file.name}</strong>
    </p>
  )
}

<button
  onClick={uploadFile}
  disabled={uploading}
>

          {
            uploading
              ? "Uploading..."
              : "Upload PDF"
          }

        </button>

        <p>{message}</p>

      </div>

      <div className="knowledge-card">

  <h2>Knowledge Base</h2>

  {

    documents.length === 0 ? (

      <p>ไม่มีเอกสาร</p>

    ) : (

      documents.map((doc) => (

        <div
          key={doc.id}
          className="document-item"
        >

          <span>
            📄 {doc.fileName}
          </span>

          <button
            className="delete-btn"
            onClick={() => deleteDocument(doc.id)}
          >
            Delete
          </button>

        </div>

      ))

    )

  }
      </div>

    </div>

  );

}
