'use client';
import * as React from 'react';
import { Upload } from 'lucide-react';
import toast from 'react-hot-toast';

const FileUploadComponent: React.FC = () => {

  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadedFiles, setUploadedFiles] = React.useState<string[]>([]);

  React.useEffect(()=>{
    const storedFiles = sessionStorage.getItem('UploadedFiles');
    if(storedFiles){
      setUploadedFiles(JSON.parse(storedFiles));
    }
  },[]);


  React.useEffect(()=>{
   sessionStorage.setItem('UploadedFiles',JSON.stringify(uploadedFiles));
  },[uploadedFiles])

  const handleFileUploadButtonClick = () => {
    const el = document.createElement('input');
    el.setAttribute('type', 'file');
    el.setAttribute('accept', 'application/pdf');
    el.addEventListener('change', async (ev) => {
      if (el.files && el.files.length > 0) {
        const file = el.files.item(0);
        if (file) {
          const formData = new FormData();
          formData.append('pdf', file);

          setIsUploading(true)

         try {
           const response =  await fetch('https://chatwithpdf-backend-0mw3.onrender.com/upload/pdf', {
            method: 'POST',
            body: formData,
          });
           const result = await response.json(); // Parse JSON response
          if(!response.ok){
             throw new Error('Upload failed');
          }
          setUploadedFiles(prev => [...prev, file.name]);
          toast.success(`✅ ${result.message}`)

         } catch (error) {
          console.error(error);
          toast.error('Failed to upload file.');
         }finally{
          setIsUploading(false)
         }
    
        }
      }
    });
    el.click();
  };

return (
  <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
    {/* Upload box */}
    <div className="bg-slate-900 text-white shadow-2xl flex flex-col gap-4 items-center p-4 rounded-lg border-white border-2 max-w-md mx-auto">
      <div
        onClick={handleFileUploadButtonClick}
        className="flex justify-center items-center flex-col cursor-pointer"
      >
        <h3 className="text-sm font-semibold mb-2">Upload PDF File</h3>
        <Upload className="w-6 h-6" />
      </div>

      {isUploading && (
        <div className="text-yellow-400 animate-pulse">Uploading...</div>
      )}
    </div>

    {/* Uploaded files below upload box */}
    {uploadedFiles.length > 0 && (
      <div className="bg-slate-800 text-white shadow-md p-4 rounded-lg border border-slate-700 w-full">
        <h4 className="text-white font-bold mb-2">Uploaded Files:</h4>
        <ul className="list-disc list-inside text-sm text-green-300">
          {uploadedFiles.map((fileName, index) => (
            <li key={index}>{fileName}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

};

export default FileUploadComponent;