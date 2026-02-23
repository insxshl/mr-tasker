const employees = [
  {
    id: 101,
    firstName: "Arhan",
    email: "arhan@company.com",
    password: "123",

    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "YouTube Script Writing",
        description: "Write 10-minute explainer script for business case study.",
        taskDate: "2026-02-12",
        category: "Content Creation"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Thumbnail Design",
        description: "Design high CTR thumbnail for latest upload.",
        taskDate: "2026-02-08",
        category: "Design"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Instagram Reel Editing",
        description: "Edit 3 short reels with captions and transitions.",
        taskDate: "2026-02-05",
        category: "Video Editing"
      }
    ]
  },

  {
    id: 102,
    firstName: "Rohan",
    email: "rohan@company.com",
    password: "123",

    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 0
    },

    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Client Meeting",
        description: "Discuss project requirements with client.",
        taskDate: "2026-02-15",
        category: "Management"
      },
      {
        taskNumber: 2,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Website Testing",
        description: "Test website responsiveness and fix bugs.",
        taskDate: "2026-02-14",
        category: "Development"
      }
    ]
  },

  {
    id: 103,
    firstName: "Zoya",
    email: "zoya@company.com",
    password: "123",

    taskCounts: {
      active: 0,
      newTask: 0,
      completed: 2,
      failed: 0
    },

    tasks: [
      {
        taskNumber: 1,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "SEO Optimization",
        description: "Optimize blog articles for search engines.",
        taskDate: "2026-02-10",
        category: "Marketing"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Data Report",
        description: "Prepare monthly analytics report.",
        taskDate: "2026-02-09",
        category: "Analytics"
      }
    ]
  }
]


const admin = [
  {
    id: 1,
    email: "admin@me.com",
    password: "123"
  }
]

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
}

export const getLocalStorage = () => {
  const employeesData = JSON.parse(localStorage.getItem("employees"));
  const adminData = JSON.parse(localStorage.getItem("admin"));

  return {
    employees: employeesData,
    admin: adminData,
  }
}