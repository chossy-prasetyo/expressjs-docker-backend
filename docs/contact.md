# Contact API Spec

## Create

Endpoint : POST /api/contacts

Headers :
- Authorization : token

Request Body :

```json
{
  "first_name": "Chossy",
  "last_name": "Aulia",           // optional
  "email": "chossy@gmail.com",    // optional
  "phone": "6282312345678"        // optional
}
```

Response Body Success (201) :

```json
{
  "data": {
    "id": 1,
    "first_name": "Chossy",
    "last_name": "Aulia",
    "email": "chossy@gmail.com",
    "phone": "6282312345678"
  }
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```

## Update

Endpoint : PUT /api/contacts/:id

Headers :
- Authorization : token

Request Body :

```json
{
  "first_name": "Aulia",
  "last_name": "Chossy",          // optional
  "email": "aulia@gmail.com",     // optional
  "phone": "6282387654321"        // optional
}
```

Response Body Success (200) :

```json
{
  "data": {
    "id": 1,
    "first_name": "Aulia",
    "last_name": "Chossy",
    "email": "aulia@gmail.com",
    "phone": "6282387654321"
  }
}
```

Response Body Error :

```json
{
  "errors": "Contact not found"
}
```

## Get

Endpoint : GET /api/contacts/:id

Headers :
- Authorization : token

Response Body Success (200) :

```json
{
  "data": {
    "id": 1,
    "first_name": "Chossy",
    "last_name": "Aulia",
    "email": "chossy@gmail.com",
    "phone": "6282312345678"
  }
}
```

Response Body Error :

```json
{
  "errors": "Contact not found"
}
```

## Search

Endpoint : GET /api/contacts

Header :
- Authorization : token

Query Params :
- name : search by first_nama / last_name (optional)
- email : search by email (optional)
- phone : serach by phone number (optional)
- page : number of page (default : 1)
- size : size per page (default : 10)

Response Body Success (200) :

```json
{
  "data": [
    {
      "id": 1,
      "first_name": "Chossy",
      "last_name": "Aulia",
      "email": "chossy@gmail.com",
      "phone": "6282312345678"
    },
    {
      "id": 2,
      "first_name": "Aulia",
      "last_name": "Chossy",
      "email": "aulia@gmail.com",
      "phone": "62823087654321"
    }
  ],
  "paging": {
    "page": 1,
    "size": 10,
    "total_page": 3,
    "total_item": 30
  }
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```

## Delete

Endpoint : DELETE /api/contacts/:id

Header :
- Authorization : token

Response Body Success (200) :

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Contact not found"
}
```
