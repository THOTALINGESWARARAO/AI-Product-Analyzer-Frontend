import { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const analyzeImage = async () => {
    if (!image) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
        "https://ai-product-analyzer-tgui.onrender.com/analyze",
        formData
      );
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error analyzing image");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        fontFamily: "system-ui, sans-serif",
        border: "1px solid #ccc",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      {/* Platform Header */}
      <div
        style={{
          textAlign: "center",
          padding: "15px 20px",
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ccc",
          fontWeight: "bold",
          fontSize: "1.2rem",
        }}
      >
        AI Product Intelligence Platform
      </div>

      {/* Two-Column Layout */}
      <div style={{ display: "flex", minHeight: "400px" }}>
        
        {/* Left Column: Upload & Actions */}
        <div
          style={{
            flex: 1,
            padding: "20px",
            borderRight: "1px solid #ccc",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <h3 style={{ margin: "0 0 10px 0" }}>Upload Product</h3>
          
          <input type="file" accept="image/*" onChange={handleImageChange} />

          {preview && (
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              <span style={{ fontSize: "0.85rem", color: "#666" }}>Preview Image</span>
              <img
                src={preview}
                alt="preview"
                style={{
                  width: "100%",
                  maxHeight: "250px",
                  objectFit: "contain",
                  borderRadius: "6px",
                  border: "1px dashed #bbb",
                }}
              />
            </div>
          )}

          <button
            onClick={analyzeImage}
            disabled={!image || loading}
            style={{
              padding: "10px 15px",
              backgroundColor: image ? "#0070f3" : "#eaeaea",
              color: image ? "#fff" : "#999",
              border: "none",
              borderRadius: "5px",
              cursor: image ? "pointer" : "not-allowed",
              fontWeight: "6px",
              marginTop: "auto",
            }}
          >
            {loading ? "Analyzing..." : "[Analyze]"}
          </button>
        </div>

        {/* Right Column: Analysis Results */}
        <div style={{ flex: 1, padding: "20px", backgroundColor: "#fafafa" }}>
          <h3 style={{ margin: "0 0 20px 0" }}>Analysis Results</h3>

          {loading && (
            <p style={{ color: "#666", fontStyle: "italic" }}>
              Analyzing image with AI...
            </p>
          )}

          {!loading && !result && (
            <p style={{ color: "#999", fontStyle: "italic" }}>
              Upload and analyze an image to view results.
            </p>
          )}

          {!loading && result && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <strong style={{ display: "block", marginBottom: "5px", color: "#444" }}>
                  Category
                </strong>
                <span style={{ fontSize: "1rem" }}>{result.category}</span>
              </div>

              <div>
                <strong style={{ display: "block", marginBottom: "5px", color: "#444" }}>
                  Description
                </strong>
                <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: "1.4", color: "#333" }}>
                  {result.description}
                </p>
              </div>

              <div>
                <strong style={{ display: "block", marginBottom: "10px", color: "#444" }}>
                  Tags
                </strong>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {result.tags?.map((tag, index) => (
                    <span
                      key={index}
                      style={{
                        padding: "4px 10px",
                        backgroundColor: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "15px",
                        fontSize: "0.85rem",
                        color: "#555",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;