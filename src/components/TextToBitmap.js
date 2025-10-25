import React, { useRef, useState } from "react";

const TextToBitmap = () => {
  const canvasRef = useRef(null);
  const [text, setText] = useState("Hello World");
  const [pixelSize, setPixelSize] = useState(3); 

  const drawBitmapText = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    
    canvas.width = 400;
    canvas.height = 200;


    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    
    ctx.font = "bold 40px Arial";
    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    
    const blockSize = pixelSize;
    for (let y = 0; y < canvas.height; y += blockSize) {
      for (let x = 0; x < canvas.width; x += blockSize) {
        const i = (y * canvas.width + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const brightness = (r + g + b) / 3;

        ctx.fillStyle = brightness < 128 ? "#000" : "#fff";
        ctx.fillRect(x, y, blockSize, blockSize);
      }
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Text to Bitmap Converter</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your text"
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "60%",
          marginBottom: "10px",
        }}
      />
      <br />

      <label>
        Pixel Size: {pixelSize}px
        <input
          type="range"
          min="1"
          max="10"
          value={pixelSize}
          onChange={(e) => setPixelSize(Number(e.target.value))}
          style={{ width: "200px", marginLeft: "10px" }}
        />
      </label>

      <br /><br />
      <button
        onClick={drawBitmapText}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Convert to Bitmap
      </button>

      <br /><br />
      <canvas ref={canvasRef} style={{ border: "1px solid #ccc" }} />
    </div>
  );
};

export default TextToBitmap;
