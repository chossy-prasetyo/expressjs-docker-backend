# User API Spec

## Register

Endpoint : POST /api/users

Request Body :

```json
{
	"name": "Chossy Aulia",
	"username": "chossy",
	"password": "password"
}
```

Response Body Success (201) :

```json
{
	"data": {
		"token": "uuid"
	}
}
```

Response Body Error :

```json
{
	"errors": "Registration failed"
}
```

## Login

Endpoint : POST /api/users/login

Request Body :

```json
{
	"username": "chossy",
	"password": "password"
}
```

Response Body Success (200) :

```json
{
	"data": {
		"token": "uuid"
	}
}
```

Response Body Error :

```json
{
	"errors": "Username or password is wrong"
}
```

## Update

Endpoint : PATCH /api/users/current

Headers : 
- Authorization : token

Request Body :

```json
{
	"name": "Chossy Prasetyo",		// optional
	"password": "newpassword"		// optional
}
```

Response Body Success (200) :

```json
{
	"data": {
		"username": "chossy",
		"name": "Chossy Prasetyo"
	}
}
```

Response Body Error :

```json
{
	"errors": "User not found"
}
```

## Get

Endpoint : GET /api/users/current

Headers : 
- Authorization : token

Response Body Success (200) :

```json
{
	"data": {
		"username": "chossy",
		"name": "Chossy Prasetyo"
	}
}
```

Response Body Error :

```json
{
	"errors": "Unauthorized"
}
```

## Logout

Endpoint : DELETE /api/users/logout

Headers : 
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
	"errors": "Unauthorized"
}
```
