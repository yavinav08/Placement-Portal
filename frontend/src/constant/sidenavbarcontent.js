export const coordinatorscreen = [
  {
    title: "Home",
    path: "/coordinator",
    cName: "navtext",
  },
  {
    title: "Registered Companies",
    path: "/coordinator/registered_companies/details",
    cName: "navtext",
  },

  {
    title: "Jobs",
    path: "/coordinator/jobs/",
    cName: "navtext",
  },
  {
    title: "Students",
    path: "/coordinator/students",
    cName: "navtext",
  },
  {
    title: "Master Data",
    path: "/coordinator/placed_students",
    cName: "navtext",
  },
  {
    title: "Programmes List",
    path: "/coordinator/programmes-list",
    cName: "navtext",
  },
  {
    title: "Slot/Spot List",
    path: "/coordinator/slot-list",
    cName: "navtext",
  },
  {
    title: "Announcements",
    path: "/coordinator/announcements",
    cName: "navtext",
  },
  {
    title: "Calendar",
    path: "/coordinator/calendar",
    cName: "navtext",
  },
];

export const companysidenav = [
  {
    title: "Job Details",
    path: "details",
    cName: "navtext",
    checkKey: "is_job_details_done",
  },
  {
    title: "Eligibility Criteria",
    path: "eligibility",
    cName: "navtext",
    checkKey: "is_eligibility_done",
  },

  {
    title: "Salary Details",
    path: "salary",
    cName: "navtext",
    checkKey: "is_salary_details_done",
  },
  {
    title: "Selection Process",
    path: "selection",
    cName: "navtext",
    checkKey: "is_selection_process_done",
  },
  {
    title: "Bond Contract",
    path: "bond",
    cName: "navtext",
    checkKey: "is_bond_contract_done",
  },
  {
    title: "Additional details",
    checkKey: "is_additional_details_done",
    path: "additional",
    cName: "navtext",
  },
];

export const studentscreen = [
  {
    title: "Home",
    path: "/student",
    cName: "navtext",
  },
  {
    title: "Registration",
    path: "/student/profile/basic-information",
    cName: "navtext",
  },
  {
    title: " Step 1 : Profile Update",
    path: "/student/profile/basic-information",
    cName: "nav-text-sublink",
    checkComplete: true,
    checkKey: "registration_complete",
  },
  {
    title: " Step 2 : CV Upload",
    path: "/student/cv-upload",
    cName: "nav-text-sublink",
    checkComplete: true,
    checkKey: "cv",
  },
  {
    title: " Step 3 : Fee Payment",
    path: "/student/fee-payment",
    cName: "nav-text-sublink",
    checkComplete: true,
    checkKey: "fee_paid",
  },
  
  {
    title: "Job Applications",
    check: true,
    path: "/student/job-application",
    cName: "navtext",
  },
  {
    title: "My Applications",
    check: true,
    path: "/student/applied-jobs",
    cName: "navtext",
  },
  {
    title: "Calendar",
    check: true,
    path: "/student/calendar",
    cName: "navtext",
  },
  // {
  //   title: "Previous Slot Interns",
  //   check: true,
  //   path: "/student/prev-slot-jobs",
  //   cName: "navtext",
  // },
  // {
  //   title: "All Current Slot Interns",
  //   check: true,
  //   path: "/student/curr-slot-jobs",
  //   cName: "navtext",
  // },
  {
    title: "Preference List",
    check: true,
    path: "/student/preferences",
    cName: "navtext",
  },
  {
    title: "Announcements",
    path: "/student/announcements",
    cName: "navtext",
  },
  // {
  //   title: "Placement Statistics",
  //   onClick: () => window.open("https://swc.iitg.ac.in/placement-stats/"),
  //   cName: "navtext",
  //   path: "/",
  // },
  {
    title: "User Guide",
    onClick: () => window.open("https://drive.google.com/file/d/1Lvka4SZpopBJXy9FdwrxyvUy-C7_Z8qK/view"),
    cName: "navtext",
    path: "/",
  },
];
