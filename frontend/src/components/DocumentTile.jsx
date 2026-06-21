import { FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import './DocumentTile.css';

export default function DocumentTile({ name, size, uploadTime, status = 'ready', active = false, onClick, delay = 0 }) {
  return (
    <motion.div
      className={`docTile ${active ? 'active' : ''}`}
      onClick={onClick}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: delay * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="docTileIcon">
        <FileText size={18} />
      </div>
      <div className="docTileInfo">
        <span className="docTileName" title={name}>{name}</span>
        <span className="docTileMeta">
          {size}
          <span className="metaSep" />
          {uploadTime}
        </span>
      </div>
      <span className={`docTileStatus ${status}`} />
      {status === 'uploading' && (
        <div className="docTileProgress" style={{ width: '60%' }} />
      )}
    </motion.div>
  );
}
