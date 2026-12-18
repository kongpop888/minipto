
// Return assignments with High priority
export function getHighPriorityAssignments(assignments) {
  return assignments.filter(
    (assignment) => assignment.priority === "High"
  );
}

// Return assignments by course
export function getAssignmentsByCourse(assignments, courseName) {
  return assignments.filter(
    (assignment) => assignment.course === courseName
  );
}

//  Calculate completed percentage
export function getCompletedPercentage(assignments) {
  if (assignments.length === 0) return 0;
  const completed = assignments.filter(
    (assignment) => assignment.status === "Completed"
  ).length;
  return (completed / assignments.length) * 100;
}

//  Search assignments by keyword
export function searchAssignments(assignments, keyword) {
  return assignments.filter(
    (assignment) =>
      assignment.title.toLowerCase().includes(keyword.toLowerCase())
  );
}
