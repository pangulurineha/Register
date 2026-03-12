import { useState } from "react";

function UploadImage({ onImageUpload }) {

  const [preview, setPreview] = useState(null);

  function handleImage(e) {

    const file = e.target.files[0];

    if (!file) return;

    // validate image type
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {

      const imageData = reader.result;

      // show preview
      setPreview(imageData);

      // send image to parent component
      if (onImageUpload) {
        onImageUpload(imageData);
      }

    };

    reader.readAsDataURL(file);
  }

  return (

    <div className="input-group">

      <label>Upload Profile Photo</label>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {preview && (

        <div className="image-preview">

          <img
            src={preview}
            alt="Student Preview"
          />

        </div>

      )}

    </div>

  );
}

export default UploadImage;