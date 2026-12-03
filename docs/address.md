# Address API Spec

## Create

Endpoint : POST /api/contacts/:contactId/addresses

Header :
- Authorization : token

Request Body :

```json
{
	"street": "St. Vila Bandung Indah",		// optional
	"city": "Bandung",
	"province": "West Java",
	"country": "Indonesia",
	"postal_code": "12345",					// optional
}
```

Response Body Success (201) :

```json
{
	"data": {
		"id": 1,
		"street": "St. Vila Bandung Indah",
		"city": "Bandung",
		"province": "West Java",
		"country": "Indonesia",
		"postal_code": "12345",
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

Endpoint : PUT /api/contacts/:contactId/addresses/:addressId

Header :
- Authorization : token

Request Body :

```json
{
	"street": "St. Vila Bandung Indah",		// optional
	"city": "Bandung",
	"province": "West Java",
	"country": "Indonesia",
	"postal_code": "12345",					// optional
}
```

Response Body Success (200) :

```json
{
	"data": {
		"id": 1,
		"street": "St. Vila Bandung Indah",
		"city": "Bandung",
		"province": "West Java",
		"country": "Indonesia",
		"postal_code": "12345",
	}
}
```

Response Body Error :

```json
{
	"errors": "Address not found"
}
```

## Get

Endpoint : GET /api/contacts/:contactId/addresses/:addressId

Header :
- Authorization : token

Response Body Success (200) :

```json
{
	"data": {
		"id": 1,
		"street": "St. Vila Bandung Indah",
		"city": "Bandung",
		"province": "West Java",
		"country": "Indonesia",
		"postal_code": "12345",
	}
}
```

Response Body Error :

```json
{
	"errors": "Address not found"
}
```

## List

Endpoint : GET /api/contacts/:contactId/addresses

Header :
- Authorization : token

Response Body Success (200) :

```json
{
	"data": [
		{
			"id": 1,
			"street": "St. Vila Bandung Indah",
			"city": "Bandung",
			"province": "West Java",
			"country": "Indonesia",
			"postal_code": "12345",
		},
		{
			"id": 2,
			"street": "St. WR. Supratman",
			"city": "Bengkulu",
			"province": "Bengkulu",
			"country": "Indonesia",
			"postal_code": "54321",
		}
	]
}
```

Response Body Error :

```json
{
	"errors": "Unauthorized"
}
```

## Delete

Endpoint : DELETE /api/contacts/:contactId/addresses/:addressId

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
  "error": "Address not found"
}
```
