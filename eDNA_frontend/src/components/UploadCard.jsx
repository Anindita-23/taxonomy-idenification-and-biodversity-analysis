import { useState } from "react";

export default function UploadCard({ className }) {
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUpload = (e) => {
    setUploadedFile(e.target.files[0]);
    // You can pass this to state in App for processing
  };

  return (
    <div className={`${className} bg-blue-700 bg-opacity-70 backdrop-blur-lg p-6 rounded-3xl shadow-2xl w-72 hover:scale-105 transition-transform`}>
      <h2 className="text-xl font-bold mb-4 text-center">Upload DNA Sample</h2>
      <input
        type="file"
        accept=".fasta,.fastq"
        onChange={handleFileUpload}
        className="w-full py-2 px-3 rounded-md cursor-pointer bg-blue-800 text-white hover:bg-blue-600"
      />
      {uploadedFile && (
        <p className="mt-2 text-sm text-center">
          Uploaded: <span className="font-semibold">{uploadedFile.name}</span>
        </p>
      )}
    </div>
  );
}
