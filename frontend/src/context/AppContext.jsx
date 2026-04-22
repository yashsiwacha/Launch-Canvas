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

  // Fetch attendance for today
  const fetchAttendance = useCallback(async () => {
    if (!instituteId) return;
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await apiClient.get(`/attendance/institute/${instituteId}/date/${today}`);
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

  const toggleAttendance = useCallback(async (studentId) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const existing = attendance.find(a => a.studentId === studentId);
      
      if (existing) {
        await apiClient.put(`/attendance/${existing.id}`, { 
          present: !existing.present 
        });
      } else {
        await apiClient.post('/attendance', {
          studentId,
          date: today,
          present: true,
          instituteId
        });
      }
      await fetchAttendance();
    } catch (error) {
      console.error("Failed to toggle attendance:", error);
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
      convertLead,
      markFollowedUp,
      toggleAttendance,
      recordFeePayment,
      fetchStudents,
      fetchLeads,
      fetchFees,
      fetchAttendance
    }),
    [attendance, fees, leads, students, instituteId, loading, convertLead, markFollowedUp, toggleAttendance, recordFeePayment, fetchStudents, fetchLeads, fetchFees, fetchAttendance]
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
