<div align="center">

# 🪑 Seatrix

**Smart Exam Seating and Invigilation Management System**

![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![Django](https://img.shields.io/badge/Django-Planned-092E20?logo=django)
![Status](https://img.shields.io/badge/Status-In%20Development-orange)

</div>

---

## 📌 Problem
Manual exam planning can be slow and error-prone:
- Students of the same subject end up side by side
- Halls or teachers get double-booked
- Last-minute changes mean redoing the plan

## 💡 Solution
Seatrix aims to generate seating plans and duty lists from
student, hall and teacher data, with clear conflict warnings.

## 👥 User Roles
| Role | Access |
|---|---|
| Admin | Manage data, generate plans, approve swaps |
| Teacher | View duties, mark attendance, request swaps |
| Student | View hall and seat number |

## ✨ Planned Features
- [ ] Role-based login
- [ ] Student, hall and teacher management
- [ ] CSV upload with validation
- [ ] Conflict-aware seat allocation
- [ ] Fair invigilator duty allocation
- [ ] Attendance and duty swap requests
- [ ] Analytics dashboard
- [ ] Printable seating charts

## 🏗️ Architecture
```mermaid
flowchart LR
    A[React Frontend] -->|REST API| B[Django Backend]
    B --> C[(PostgreSQL)]
```
*The backend and database are not built yet.*

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend (planned) | Django, Django REST Framework |
| Database (planned) | PostgreSQL |

<!-- ## 🚀 Getting Started
```bash
git clone <your-repo-url>
cd <project-folder>
npm install
npm run dev
``` -->

## 🗺️ Roadmap
1. **Phase 1:** Frontend with sample data
2. **Phase 2:** Django API and authentication
3. **Phase 3:** Testing and deployment

<!-- ## 👤 Author
**Namilakonda Sai Prapul** -->
