# API Documentation

Base URL

http://localhost:5000/api

---

# Authentication APIs

## Register User

POST /auth/register

### Request Body

{
  "name": "Diya",
  "email": "diya@gmail.com",
  "password": "123456"
}

### Response

{
  "success": true,
  "user": {}
}

---

## Login User

POST /auth/login

### Request Body

{
  "email": "diya@gmail.com",
  "password": "123456"
}

### Response

{
  "success": true,
  "token": "jwt_token"
}

---

# Leads APIs

## Get Leads

GET /leads

### Query Parameters

?page=1

&status=Qualified

&source=Instagram

&search=rahul

&sort=latest

### Response

{
  "success": true,
  "leads": [],
  "pagination": {}
}

---

## Create Lead

POST /leads

### Headers

Authorization: Bearer token

### Request Body

{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "status": "New",
  "source": "Website"
}

---

## Update Lead

PUT /leads/:id

### Headers

Authorization: Bearer token

### Request Body

{
  "status": "Qualified"
}

---

## Delete Lead

DELETE /leads/:id

### Headers

Authorization: Bearer token

---

# Roles

## Admin
- Create
- Update
- Delete

## Sales User
- View only