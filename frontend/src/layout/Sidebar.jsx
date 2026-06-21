import { useState, useCallback } from 'react';
import { MessageSquare, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassButton from '../components/GlassButton';
import DocumentTile from '../components/DocumentTile';
import UploadDropZone from '../components/UploadDropZone';
import './Sidebar.css';

export default function Sidebar({
  documents,
  activeDocId,
  onSelectDoc,
  onUpload,
  mobileOpen = false,
  onCloseMobile,
}) {
  const [showUploadZone, setShowUploadZone] = useState(false);

  const handleDrop = useCallback((acceptedFiles) => {
    if (onUpload && acceptedFiles.length > 0) {
      onUpload(acceptedFiles);
      setShowUploadZone(false);
    }
  }, [onUpload]);

  return (
    <>
      {mobileOpen && <div className="sidebarOverlay" onClick={onCloseMobile} />}
      <motion.aside
        className={`sidebar ${mobileOpen ? 'mobileOpen' : ''}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Logo */}
        <div className="sidebarLogo">
          <div className="logoIcon">
            <MessageSquare size={20} />
          </div>
          <div className="logoText">
            <span className="logoName">DocChat</span>
            <span className="logoTagline">Chat with documents</span>
          </div>
        </div>

        {/* Upload Button */}
        <div className="sidebarUploadBtn">
          <GlassButton
            variant="primary"
            fullWidth
            onClick={() => setShowUploadZone(!showUploadZone)}
          >
            <span className="btnIcon"><Plus size={16} /></span>
            Upload Document
          </GlassButton>
        </div>

        {/* Upload Drop Zone */}
        {showUploadZone && (
          <UploadDropZone onDrop={handleDrop} />
        )}

        {/* Documents List */}
        <span className="sidebarSectionLabel">Your Documents</span>
        <div className="sidebarDocsList">
          {documents.map((doc, idx) => (
            <DocumentTile
              key={doc.id}
              name={doc.name}
              size={doc.size}
              uploadTime={doc.uploadTime}
              status={doc.status}
              active={doc.id === activeDocId}
              onClick={() => onSelectDoc(doc.id)}
              delay={idx}
            />
          ))}
        </div>

        {/* User Pill */}
        <div className="userPill">
          <div className="userAvatar">JD</div>
          <div className="userInfo">
            <span className="userName">John Doe</span>
            <span className="userStatus">
              <span className="userStatusDot" />
              Online
            </span>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
