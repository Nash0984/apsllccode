import React, { createContext, useContext, useState, useRef, ReactNode, useCallback } from 'react';
import { analyzeAuditTrail } from '../services/gemini';

export interface SessionEvent {
  timestamp: string;
  type: string;
  details: string;
  statute?: string;
}

export interface IntegrityConflict {
  severity: string;
  description: string;
  eventsAffected: string[];
}

export interface IntegrityReport {
  hasConflicts: boolean;
  conflicts: IntegrityConflict[];
}

interface CaseContextType {
  activeCaseId: string | null;
  setActiveCaseId: (id: string | null) => void;
  isCaseBound: boolean;
  sessionLog: SessionEvent[];
  addEvent: (type: string, details: string, statute?: string) => void;
  dispatchAuditTrail: (downloadContainer: HTMLElement) => Promise<void>;
  performIntegrityCheck: () => Promise<void>;
  integrityReport: IntegrityReport | null;
  isAnalyzingIntegrity: boolean;
  setIntegrityReport: (report: IntegrityReport | null) => void;
  isDispatching: boolean;
}

const CaseContext = createContext<CaseContextType | undefined>(undefined);

export function CaseProvider({ children }: { children: ReactNode }) {
  const [activeCaseId, setCaseId] = useState<string | null>(null);
  const [sessionLog, setSessionLog] = useState<SessionEvent[]>([]);
  const [integrityReport, setIntegrityReport] = useState<IntegrityReport | null>(null);
  const [isAnalyzingIntegrity, setIsAnalyzingIntegrity] = useState(false);
  const [isDispatching, setIsDispatching] = useState(false);
  const logVersion = useRef(0);
  const caseIdRef = useRef<string | null>(null);

  const setActiveCaseId = useCallback((id: string | null) => {
    if (caseIdRef.current === id) return;
    caseIdRef.current = id;
    logVersion.current++;
    setCaseId(id);
    setSessionLog([]);
    setIntegrityReport(null);
  }, []);

  const addEvent = useCallback((type: string, details: string, statute?: string) => {
    // A request started for a previous case must not enter the next case's log.
    if (!activeCaseId || caseIdRef.current !== activeCaseId) return;
    logVersion.current++;
    setSessionLog(prev => [...prev, {
      timestamp: new Date().toISOString(),
      type,
      details,
      statute
    }]);
    setIntegrityReport(null);
  }, [activeCaseId]);

  const performIntegrityCheck = useCallback(async () => {
    if (sessionLog.length < 2) return;
    const version = logVersion.current;
    setIsAnalyzingIntegrity(true);
    try {
      const report = await analyzeAuditTrail(sessionLog);
      if (version === logVersion.current) setIntegrityReport(report);
    } catch (error) {
      console.error("Integrity check failed:", error);
      throw error;
    } finally {
      setIsAnalyzingIntegrity(false);
    }
  }, [sessionLog]);

  // Saves the session audit log as a JSON file in the visitor's browser. Nothing is sent to a server.
  const dispatchAuditTrail = useCallback(async (downloadContainer: HTMLElement) => {
    if (!activeCaseId) throw new Error('Set a sample case ID before downloading.');
    if (!downloadContainer.isConnected) throw new Error('Reopen the download window and try again.');

    setIsDispatching(true);
    try {
      const auditData = {
        auditId: `APS-AUDIT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        exportDate: new Date().toISOString(),
        caseId: activeCaseId,
        authority: "Applied Policy Systems LLC",
        events: sessionLog
      };
      const blob = new Blob([JSON.stringify(auditData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `APS_AUDIT_LOG_${activeCaseId.replace(/[^A-Za-z0-9_-]/g, '')}.json`;
      link.hidden = true;
      // A modal focus trap correctly blocks clicks outside its subtree, even
      // programmatic ones. Keep this local download inside the active dialog.
      downloadContainer.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
        // Let the browser start consuming the Blob before releasing its URL.
        setTimeout(() => { URL.revokeObjectURL(url); }, 1000);
      }
    } finally {
      setIsDispatching(false);
    }
  }, [activeCaseId, sessionLog]);

  const value = {
    activeCaseId,
    setActiveCaseId,
    isCaseBound: activeCaseId !== null,
    sessionLog,
    addEvent,
    dispatchAuditTrail,
    performIntegrityCheck,
    integrityReport,
    isAnalyzingIntegrity,
    setIntegrityReport,
    isDispatching
  };

  return (
    <CaseContext.Provider value={value}>
      {children}
    </CaseContext.Provider>
  );
}

export function useCase() {
  const context = useContext(CaseContext);
  if (context === undefined) {
    throw new Error('useCase must be used within a CaseProvider');
  }
  return context;
}
