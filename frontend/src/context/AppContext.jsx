import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import apiClient from "../services/apiClient";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [leads, setLeads] = useState([]);
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [instituteId, setInstituteId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch institute data from localStorage (set during login)
  useEffect(() => {
    const storedInstituteId = localStorage.getItem("institute_id");
    if (storedInstituteId) {
      setInstituteId(parseInt(storedInstituteId));
    }
  }, []);

  // Fetch students
  const fetchStudents = useCallback(async () => {
    if (!instituteId) return;
    try {
      const response = await apiClient.get(`/students/institute/${instituteId}`);
      setStudents(response.data || []);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    }
  }, [instituteId]);

  const createStudent = useCallback(async (studentData) => {
    if (!instituteId) return;
    try {
      const response = await apiClient.post("/students", {
        ...studentData,
        institute: { id: instituteId },
        active: true
      });
      setStudents((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Failed to create student:", error);
      throw error;
    }
  }, [instituteId]);

  // Fetch leads
  const fetchLeads = useCallback(async () => {
    if (!instituteId) return;
    try {
      const response = await apiClient.get(`/leads/institute/${instituteId}`);
      setLeads(response.data || []);
    } catch (error) {
      console.error("Failed to fetch leads:", error);
    }
  }, [instituteId]);

  const createLead = useCallback(async (leadData) => {
    if (!instituteId) return;
    try {
      const response = await apiClient.post("/leads", {
        ...leadData,
        status: leadData.status || "NEW",
        institute: { id: instituteId }
      });
      setLeads((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Failed to create lead:", error);
      throw error;
    }
  }, [instituteId]);

  // Fetch fees
  const fetchFees = useCallback(async () => {
    if (!instituteId) return;
    try {
      const response = await apiClient.get(`/fees/institute/${instituteId}`);
      setFees(response.data || []);
    } catch (error) {
      console.error("Failed to fetch fees:", error);
    }
  }, [instituteId]);

  const createFee = useCallback(async (feeData) => {
    if (!instituteId) return;
    try {
      const response = await apiClient.post("/fees", {
        amount: Number(feeData.amount),
        month: Number(feeData.month),
        year: Number(feeData.year),
        status: feeData.status || "PENDING",
        paidAmount: Number(feeData.paidAmount || 0),
        student: { id: Number(feeData.studentId) },
        institute: { id: instituteId }
      });
      setFees((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Failed to create fee:", error);
      throw error;
    }
  }, [instituteId]);

  // Fetch attendance for a date (defaults to today)
  const fetchAttendance = useCallback(async (dateValue) => {
    if (!instituteId) return;
    try {
      const targetDate = dateValue || new Date().toISOString().split("T")[0];
      const response = await apiClient.get(`/attendance/institute/${instituteId}/date/${targetDate}`);
      setAttendance(response.data || []);
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    }
  }, [instituteId]);

  // Initial load and refetch on instituteId change
  useEffect(() => {
    if (instituteId) {
      setLoading(true);
      Promise.all([fetchStudents(), fetchLeads(), fetchFees(), fetchAttendance()])
        .finally(() => setLoading(false));
    }
  }, [instituteId, fetchStudents, fetchLeads, fetchFees, fetchAttendance]);

  const convertLead = useCallback(async (leadId) => {
    try {
      await apiClient.put(`/leads/${leadId}`, { status: "CONVERTED" });
      await fetchLeads();
    } catch (error) {
      console.error("Failed to convert lead:", error);
    }
  }, [fetchLeads]);

  const markFollowedUp = useCallback(async (leadId) => {
    try {
      await apiClient.put(`/leads/${leadId}/follow-up`);
      await fetchLeads();
    } catch (error) {
      console.error("Failed to mark follow-up:", error);
    }
  }, [fetchLeads]);

  const markAttendanceStatus = useCallback(async ({ studentId, present, date }) => {
    if (!instituteId) return;
    try {
      const targetDate = date || new Date().toISOString().split("T")[0];
      const existing = attendance.find(
        (record) => record.student?.id === studentId || record.studentId === studentId
      );

      // Use POST upsert style to support both backend variants:
      // - old backend without PUT /attendance/{id}
      // - new backend with explicit update endpoint
      let response;
      try {
        response = await apiClient.post("/attendance", {
          ...(existing?.id ? { id: existing.id } : {}),
          date: targetDate,
          present,
          student: { id: studentId },
          institute: { id: instituteId }
        });
      } catch (primaryError) {
        // Fallback A: update route for backends expecting PUT on existing records.
        if (existing?.id) {
          try {
            response = await apiClient.put(`/attendance/${existing.id}`, { present });
          } catch {
            throw primaryError;
          }
        } else {
          // Fallback B: primitive id payload for variants mapping request differently.
          try {
            response = await apiClient.post("/attendance", {
              date: targetDate,
              present,
              studentId,
              instituteId
            });
          } catch {
            throw primaryError;
          }
        }
      }

      // Immediate local update for snappy UI and to avoid stale button state.
      setAttendance((prev) => {
        const updated = response.data;
        const updatedStudentId = updated?.student?.id || updated?.studentId;
        const remaining = prev.filter((record) => {
          const recordStudentId = record.student?.id || record.studentId;
          return recordStudentId !== updatedStudentId;
        });
        return [...remaining, updated];
      });

      // Best-effort refresh from server to keep page in sync.
      try {
        await fetchAttendance(targetDate);
      } catch {
        // UI already updated from response, so ignore refresh failure.
      }

      return response.data;
    } catch (error) {
      console.error("Failed to mark attendance:", error);
      throw error;
    }
  }, [attendance, fetchAttendance, instituteId]);

  const recordFeePayment = useCallback(async (feeId, amount) => {
    try {
      await apiClient.post(`/fees/${feeId}/payment?amount=${amount}`);
      await fetchFees();
    } catch (error) {
      console.error("Failed to record payment:", error);
    }
  }, [fetchFees]);

  const contextValue = useMemo(
    () => ({
      leads,
      students,
      fees,
      attendance,
      instituteId,
      loading,
      setFees,
      createStudent,
      createLead,
      createFee,
      convertLead,
      markFollowedUp,
      markAttendanceStatus,
      recordFeePayment,
      fetchStudents,
      fetchLeads,
      fetchFees,
      fetchAttendance
    }),
    [attendance, fees, leads, students, instituteId, loading, createStudent, createLead, createFee, convertLead, markFollowedUp, markAttendanceStatus, recordFeePayment, fetchStudents, fetchLeads, fetchFees, fetchAttendance]
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
