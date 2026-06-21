import { useState, useEffect, useRef, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

/**
 * Progressively renders PDF pages as JPEG data URLs.
 * Returns { pages, isRendering, totalPages, error, retryPage }.
 */
export function usePdfRenderer(file) {
  const [pages, setPages] = useState([]);
  const [isRendering, setIsRendering] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState(null);
  const cancelRef = useRef(false);
  const pdfDocRef = useRef(null);

  const renderSinglePage = useCallback(async (pdf, pageNum) => {
    try {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: 0.4 });
      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport }).promise;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
      return {
        pageNum,
        dataUrl,
        width: viewport.width,
        height: viewport.height,
      };
    } catch (err) {
      return {
        pageNum,
        error: err.message,
        dataUrl: null,
      };
    }
  }, []);

  /** Re-render a single failed page */
  const retryPage = useCallback(async (pageNum) => {
    if (!pdfDocRef.current) return;
    const result = await renderSinglePage(pdfDocRef.current, pageNum);
    setPages((prev) => prev.map((p) => (p.pageNum === pageNum ? result : p)));
  }, [renderSinglePage]);

  useEffect(() => {
    if (!file) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPages([]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTotalPages(0);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setError(null);
      pdfDocRef.current = null;
      return;
    }

    // Non-PDF guard
    if (
      !file.name?.toLowerCase().endsWith('.pdf') &&
      file.type !== 'application/pdf'
    ) {
      setError('NOT_PDF');
      setIsRendering(false);
      return;
    }

    cancelRef.current = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPages([]);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsRendering(true);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setError(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const pdf = await pdfjsLib.getDocument({ data: e.target.result }).promise;
        pdfDocRef.current = pdf;
        setTotalPages(pdf.numPages);

        for (let i = 1; i <= pdf.numPages; i++) {
          if (cancelRef.current) break;
          const result = await renderSinglePage(pdf, i);
          if (!cancelRef.current) {
            setPages((prev) => [...prev, result]);
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        if (!cancelRef.current) {
          setIsRendering(false);
        }
      }
    };
    reader.readAsArrayBuffer(file);

    return () => {
      cancelRef.current = true;
    };
  }, [file, renderSinglePage]);

  return { pages, isRendering, totalPages, error, retryPage };
}
