import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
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
  dispatchAuditTrail: () => Promise<void>;
  performIntegrityCheck: () => Promise<void>;
  integrityReport: IntegrityReport | null;
  isAnalyzingIntegrity: boolean;
  setIntegrityReport: (report: IntegrityReport | null) => void;
  isDispatching: boolean;
}

const CaseContext = createContext<CaseContextType | undefined>(undefined);

export function CaseProvider({ children }: { children: ReactNode }) {
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [sessionLog, setSessionLog] = useState<SessionEvent[]>([]);
  const [integrityReport, setIntegrityReport] = useState<IntegrityReport | null>(null);
  const [isAnalyzingIntegrity, setIsAnalyzingIntegrity] = useState(false);
  const [isDispatching, setIsDispatching] = useState(false);

  const addEvent = useCallback((type: string, details: string, statute?: string) => {
    setSessionLog(prev => [...prev, {
      timestamp: new Date().toISOString(),
      type,
      details,
      statute
    }]);
    setIntegrityReport(null);
  }, []);

  const performIntegrityCheck = useCallback(async () => {
    if (sessionLog.length < 2) return;
    setIsAnalyzingIntegrity(true);
    try {
      const report = await analyzeAuditTrail(sessionLog);
      setIntegrityReport(report);
    } catch (error) {
      console.error("Integrity check failed:", error);
      throw error;
    } finally {
      setIsAnalyzingIntegrity(false);
    }
  }, [sessionLog]);

  // Saves the session audit log as a JSON file in the visitor's browser. Nothing is sent to a server.
  const dispatchAuditTrail = useCallback(async () => {
    if (!activeCaseId) return;

    setIsDispatching(true);
    try {
      const auditData = {
        auditId: `APS-AUDIT-${Math.random().toString(36).substring(7).toUpperCase()}`,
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
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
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
