# LinkIt-like Backend Clone (Node.js + Express + MongoDB)

A pragmatic clone of an educational assessment & analytics backend: multi-tenant (district/school), RBAC, assessments, item scoring, submissions, analytics, and interventions workflows.


## Core API (v1)

- Auth: `POST /auth/register`, `POST /auth/login`
- Orgs: `GET /orgs`, `POST /orgs`
- Schools: `GET /schools`, `POST /schools`
- Users: `GET /users`, `POST /users`, `GET /users/me`
- Students: `GET /students`, `POST /students`
- Assessments: `GET /assessments`, `POST /assessments`, `POST /assessments/:id/publish`
- Submissions: `POST /submissions`, `GET /submissions`
- Analytics: `GET /analytics/proficiency-by-standard`, `GET /analytics/student-growth`
- Interventions: `GET /interventions`, `POST /interventions`, `POST /interventions/auto-from-assessment`

Use `Authorization: Bearer <token>` and `x-org-id` if needed.

## Notes

- Scoring supports MCQ and numeric items; open-ended scoring can be integrated later (ML/rubric).
- RBAC roles: `ADMIN`, `PRINCIPAL`, `TEACHER`, `ANALYST`.
- Multi-tenancy via `org` and `school` references.
- Analytics endpoints use MongoDB aggregation.

## Folder Structure
```
src/
  controllers/   # Route handlers
  lib/           # db, jwt, scoring, swagger
  middleware/    # error handling, auth, RBAC
  models/        # Org, School, User, Student, Assessment, Submission, Intervention
  routes/        # Express routers
  scripts/       # seed, docs
```

## Roadmap
- Add pagination & filtering utils
- Import/export (CSV/Excel)
- Granular permissions per assessment
- Open-ended item rubrics
- Queue for heavy analytics (BullMQ/Redis)
- SSO (SAML/OIDC) for districts
