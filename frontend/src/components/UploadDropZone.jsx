import { useDropzone } from 'react-dropzone';
import { Upload, FileUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './UploadDropZone.css';

export default function UploadDropZone({ onDrop, compact = false }) {
  const handleDropRejected = (rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const errors = rejectedFiles[0].errors?.map(e => e.message).join(', ') || 'Unknown error';
      alert(`File rejected: ${errors}. Please upload a PDF file.`);
    }
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop: (acceptedFiles) => {
      // Extra safety: filter to only .pdf files
      const pdfFiles = acceptedFiles.filter(f => f.name.toLowerCase().endsWith('.pdf'));
      if (pdfFiles.length === 0 && acceptedFiles.length > 0) {
        alert('Only PDF files are supported. Please upload a .pdf file.');
        return;
      }
      if (pdfFiles.length > 0) {
        onDrop(pdfFiles);
      }
    },
    onDropRejected: handleDropRejected,
    accept: {
      'application/pdf': ['.pdf'],
    },
    noClick: compact,
    noKeyboard: compact,
    multiple: false,
  });

  // Full-screen drag overlay for compact mode
  if (compact) {
    return (
      <AnimatePresence>
        {isDragActive && (
          <motion.div
            className="dropZoneOverlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            {...getRootProps()}
          >
            <input {...getInputProps()} />
            <div className="dropZoneOverlayContent">
              <div className="dropZoneIcon">
                <FileUp size={24} />
              </div>
              <div className="dropZoneTitle">Drop your document here</div>
              <div className="dropZoneHint">PDF files supported</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      {...getRootProps()}
      className={`dropZone ${isDragActive ? 'active' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <input {...getInputProps()} />
      <div className="dropZoneIcon">
        {isDragActive ? <FileUp size={22} /> : <Upload size={22} />}
      </div>
      <div className="dropZoneTitle">
        {isDragActive ? 'Drop here to upload' : 'Upload Document'}
      </div>
      <div className="dropZoneHint">
        Drag & drop or <span className="dropZoneBrowse" onClick={open}>browse files</span>
        <br />
        PDF files — Max 50MB
      </div>
    </motion.div>
  );
}
