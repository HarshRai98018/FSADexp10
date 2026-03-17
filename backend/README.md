# Academic Portal Basic API

Beginner-level Spring Boot + MySQL project using package prefix `com.klu`.

## Features

- Add student
- List students
- Delete student

## API Base URL

`http://localhost:8082/api/students`

## Endpoints

- `GET /api/students`
- `POST /api/students`
- `DELETE /api/students/{id}`

## Sample JSON for POST

```json
{
  "id": 101,
  "name": "Ravi",
  "course": "B.Tech CSE"
}
```

## Run

```bash
mvn spring-boot:run
```
