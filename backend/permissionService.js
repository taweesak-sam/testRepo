const students = require("./data/students.json");

function isValidStudentId(studentId) {
  return /^\d{8}$/.test(studentId);
}

function getPermission(studentId) {
  if (!isValidStudentId(studentId)) {
    return {
      ok: false,
      error: "invalid_id",
      message: "student_id must be exactly 8 digits"
    };
  }

  const student = students.find((s) => s.student_id === studentId);

  if (!student) {
    return {
      ok: true,
      result: {
        student_id: studentId,
        status: "not_found",
        can_access: false
      }
    };
  }

  if (student.status === "suspended") {
    return {
      ok: true,
      result: {
        student_id: student.student_id,
        status: "suspended",
        can_access: false,
        reason: student.reason || "suspended"
      }
    };
  }

  return {
    ok: true,
    result: {
      student_id: student.student_id,
      status: "active",
      can_access: true
    }
  };
}

module.exports = {
  isValidStudentId,
  getPermission
};
