export const getFieldsForJobFilter = (data) => {
  if (data === null || data === undefined) return "";
  const len = data.length;
  // Initializing with -_id because we never want final user to see
  // the internal details of db such as id. 
  let include_string = "-_id";  
  const schooling_property = [
    "x_percentage",
    "x_pass_year",
    "x_board",
    "x_exam_medium",
    "xii_percentage",
    "xii_pass_year",
    "xii_exam_board",
    "xii_exam_medium",
    "gap",
    "reason_gap",
  ];
  for (var i = 0; i < len; ++i) {
    if (schooling_property.includes(data[i])) {
      data[i] = "schooling." + data[i];
    }
    include_string = include_string + " " + data[i];
  }
  return include_string;
};
