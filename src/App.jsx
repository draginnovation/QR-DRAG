import { useState, useRef, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, Link as LinkIcon, Settings2, QrCode } from "lucide-react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const [qrColor, setQrColor] = useState("#0f172a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [qrSize, setQrSize] = useState(256);
  const [isMounted, setIsMounted] = useState(false);
  const qrRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const downloadQRCode = () => {
    if (!url) return;
    const canvas = qrRef.current?.querySelector("canvas");
    if (canvas) {
      const pngUrl = canvas
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream");
      let downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = `qr-code-${Date.now()}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  if (!isMounted) return null; // Avoid hydration mismatch

  return (
    <div className="container">
      {/* Animated Background Shapes */}
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
      <div className="bg-shape shape-3"></div>

      <header className="header">
        <div className="company-badge">
          <span className="sparkle">✨</span> By Drag Innovation
        </div>
        <h1 className="title">QR Generator</h1>
        <p className="subtitle">Instant, beautiful QR codes for your links</p>
      </header>

      <main className="glass-card">
        <div className="input-group">
          <label className="input-label" htmlFor="qr-input">
            Enter URL or Text
          </label>
          <div className="input-wrapper">
            <LinkIcon className="input-icon" size={20} />
            <input
              id="qr-input"
              type="text"
              className="url-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="qr-section">
          {url ? (
            <div className="qr-wrapper" ref={qrRef} title="Your generated QR code">
              <QRCodeCanvas
                value={url}
                size={qrSize}
                bgColor={bgColor}
                fgColor={qrColor}
                level={"H"}
                includeMargin={true}
                imageSettings={{
                  src: "",
                  x: undefined,
                  y: undefined,
                  height: 24,
                  width: 24,
                  excavate: true,
                }}
              />
            </div>
          ) : (
            <div className="empty-state">
              <QrCode className="empty-icon" size={48} strokeWidth={1} />
              <p>Type something to generate <br/>your QR code</p>
            </div>
          )}
        </div>

        <div className="controls">
          <button
            className="options-toggle"
            onClick={() => setShowOptions(!showOptions)}
            aria-expanded={showOptions}
          >
            <Settings2 size={16} />
            {showOptions ? "Hide customization" : "Customize design"}
          </button>

          {showOptions && (
            <div className="options-panel">
              <div className="color-picker-group">
                <label className="input-label">QR Color</label>
                <input
                  type="color"
                  className="color-picker"
                  value={qrColor}
                  onChange={(e) => setQrColor(e.target.value)}
                />
              </div>
              <div className="color-picker-group">
                <label className="input-label">Background</label>
                <input
                  type="color"
                  className="color-picker"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                />
              </div>
              <div className="slider-group">
                <label className="input-label">Size: {qrSize}px</label>
                <input
                  type="range"
                  min="128"
                  max="384"
                  step="8"
                  value={qrSize}
                  onChange={(e) => setQrSize(Number(e.target.value))}
                  className="slider"
                />
              </div>
            </div>
          )}
        </div>

        <button
          className="download-btn"
          onClick={downloadQRCode}
          disabled={!url}
        >
          <Download size={20} />
          {url ? "Download QR Code" : "Awaiting Input..."}
        </button>
      </main>
    </div>
  );
}

export default App;
