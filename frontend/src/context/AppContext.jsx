import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import apiClient from "../services/apiClient";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [leads, setLeads] = useState([]);
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [batchTeachers, setBatchTeachers] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [instituteId, setInstituteId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Role info from localStorage
  const userRole = localStorage.getItem("user_role") || "ADMIN";
  const userId = localStorage.getItem("user_id") ? Number(localStorage.getItem("user_id")) : null;
  const userBatch = localStorage.getItem("user_batch") || "";
  const userName = localStorage.getItem("user_name") || "";

  const isAdmin = userRole === "ADMIN" || userRole === "STAFF";
  const isTeacher = userRole === "TEACHER";
  const isStudent = userRole === "STUDENT";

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
    if (isTeacher || isStudent) {
      setFees([]);
      return;
    }
    try {
      const response = await apiClient.get(`/fees/institute/${instituteId}`);
      setFees(response.data || []);
    } catch (error) {
      console.error("Failed to fetch fees:", error);
    }
  }, [instituteId, isStudent, isTeacher]);

  const createFee = useCallback(async (feeData) => {
    if (!instituteId) return;
    if (isTeacher || isStudent) {
      throw new Error("You do not have access to the fee system");
    }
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
  }, [instituteId, isStudent, isTeacher]);

  // Fetch attendance for a date (defaults to today)
  const fetchAttendance = useCallback(async (dateValue) => {
    if (!instituteId) return;
    try {
      const targetDate = dateValue || new Date().toISOString().split("T")[0];
      const response = await apiClient.get(`/attendance/date/${targetDate}`);
      setAttendance(response.data || []);
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    }
  }, [instituteId]);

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

      // New backend expects AttendanceRequest DTO: { studentId, date, present, remarks? }
      const response = await apiClient.post("/attendance", {
        studentId: Number(studentId),
        date: targetDate,
        present
      });

      // Immediate local update for snappy UI
      setAttendance((prev) => {
        const updated = response.data;
        const updatedStudentId = updated?.student?.id || updated?.studentId;
        const remaining = prev.filter((record) => {
          const recordStudentId = record.student?.id || record.studentId;
          return recordStudentId !== updatedStudentId;
        });
        return [...remaining, updated];
      });

      // Best-effort server refresh
      try {
        await fetchAttendance(targetDate);
      } catch {
        // UI already updated from response
      }

      return response.data;
    } catch (error) {
      console.error("Failed to mark attendance:", error);
      throw error;
    }
  }, [attendance, fetchAttendance, instituteId]);

  const recordFeePayment = useCallback(async (feeId, amount) => {
    if (isTeacher || isStudent) {
      throw new Error("You do not have access to the fee system");
    }
    try {
      await apiClient.post(`/fees/${feeId}/payment?amount=${amount}`);
      await fetchFees();
    } catch (error) {
      console.error("Failed to record payment:", error);
      throw error;
    }
  }, [fetchFees, isStudent, isTeacher]);

  // ── Assignments ──────────────────────────────────────────────────────────────
  const fetchAssignments = useCallback(async (batch, type) => {
    try {
      const params = new URLSearchParams();
      if (batch) params.append("batch", batch);
      if (type) params.append("type", type);
      const response = await apiClient.get(`/assignments?${params.toString()}`);
      setAssignments(response.data || []);
    } catch (error) {
      console.error("Failed to fetch assignments:", error);
    }
  }, []);

  const createAssignment = useCallback(async (data) => {
    try {
      const response = await apiClient.post("/assignments", data);
      setAssignments((prev) => [response.data, ...prev]);
      return response.data;
    } catch (error) {
      console.error("Failed to create assignment:", error);
      throw error;
    }
  }, []);

  const deleteAssignment = useCallback(async (id) => {
    try {
      await apiClient.delete(`/assignments/${id}`);
      setAssignments((prev) => prev.filter((a) => a.id !== id));
    } catch (error) {
      console.error("Failed to delete assignment:", error);
      throw error;
    }
  }, []);

  // ── Timetable ─────────────────────────────────────────────────────────────────
  const fetchTimetable = useCallback(async (batch) => {
    try {
      const params = batch ? `?batch=${encodeURIComponent(batch)}` : "";
      const response = await apiClient.get(`/timetable${params}`);
      setTimetable(response.data || []);
    } catch (error) {
      console.error("Failed to fetch timetable:", error);
    }
  }, []);

  const createTimetableEntry = useCallback(async (data) => {
    try {
      const response = await apiClient.post("/timetable", data);
      setTimetable((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error("Failed to create timetable entry:", error);
      throw error;
    }
  }, []);

  const deleteTimetableEntry = useCallback(async (id) => {
    try {
      await apiClient.delete(`/timetable/${id}`);
      setTimetable((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      console.error("Failed to delete timetable entry:", error);
      throw error;
    }
  }, []);

  // ── Batch-Teachers ────────────────────────────────────────────────────────────
  const fetchBatchTeachers = useCallback(async () => {
    try {
      const [btResponse, teacherResponse] = await Promise.all([
        apiClient.get("/batch-teachers"),
        apiClient.get("/batch-teachers/teachers"),
      ]);
      setBatchTeachers(btResponse.data || []);
      setTeachers(teacherResponse.data || []);
    } catch (error) {
      console.error("Failed to fetch batch-teachers:", error);
    }
  }, []);

  const assignTeacherToBatch = useCallback(async (teacherId, batch) => {
    try {
      const response = await apiClient.post("/batch-teachers/assign", { teacherId, batch });
      setBatchTeachers((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error("Failed to assign teacher:", error);
      throw error;
    }
  }, []);

  const unassignTeacher = useCallback(async (teacherId, batch) => {
    try {
      await apiClient.delete(`/batch-teachers/unassign?teacherId=${teacherId}&batch=${encodeURIComponent(batch)}`);
      setBatchTeachers((prev) =>
        prev.filter((bt) => !(bt.teacher?.id === teacherId && bt.batch === batch))
      );
    } catch (error) {
      console.error("Failed to unassign teacher:", error);
      throw error;
    }
  }, []);

  // Initial load and refetch on instituteId change
  useEffect(() => {
    if (!instituteId) return;

    setLoading(true);
    Promise.all([
      fetchStudents(),
      fetchLeads(),
      fetchFees(),
      fetchAttendance(),
      fetchAssignments(isStudent ? userBatch : undefined),
      fetchTimetable(isStudent ? userBatch : undefined),
    ]).finally(() => setLoading(false));
  }, [
    instituteId,
    isStudent,
    userBatch,
    fetchStudents,
    fetchLeads,
    fetchFees,
    fetchAttendance,
    fetchAssignments,
    fetchTimetable,
  ]);

  const contextValue = useMemo(
    () => ({
      leads, students, fees, attendance,
      assignments, timetable, batchTeachers, teachers,
      instituteId, loading,
      // Role info
      userRole, userId, userBatch, userName, isAdmin, isTeacher, isStudent,
      // Setters
      setFees,
      // Core CRUD
      createStudent, createLead, createFee,
      convertLead, markFollowedUp,
      markAttendanceStatus, recordFeePayment,
      // Fetch
      fetchStudents, fetchLeads, fetchFees, fetchAttendance,
      // Assignments
      fetchAssignments, createAssignment, deleteAssignment,
      // Timetable
      fetchTimetable, createTimetableEntry, deleteTimetableEntry,
      // Batch-Teachers
      fetchBatchTeachers, assignTeacherToBatch, unassignTeacher,
    }),
    [
      attendance, fees, leads, students,
      assignments, timetable, batchTeachers, teachers,
      instituteId, loading,
      userRole, userId, userBatch, userName, isAdmin, isTeacher, isStudent,
      createStudent, createLead, createFee,
      convertLead, markFollowedUp,
      markAttendanceStatus, recordFeePayment,
      fetchStudents, fetchLeads, fetchFees, fetchAttendance,
      fetchAssignments, createAssignment, deleteAssignment,
      fetchTimetable, createTimetableEntry, deleteTimetableEntry,
      fetchBatchTeachers, assignTeacherToBatch, unassignTeacher,
    ]
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
