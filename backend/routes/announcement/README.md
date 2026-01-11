# API DOCUMENTATION (announcements)

  

- Remarks :

  

- Access given to college admin, placement co-ordinators.

  

  

## Endpoints:-


### 1. **Get all announcements**

```http

GET /api/v1/announcement
```
**Parameters**

- roll_Number (optional) -- Student roll number to get announcements specific to student major and minor branch. in case this is not provided all announcements are fetched.
- Retrieves all announcements

- Example Response on success **(status code 200)**

```javascript
{
    "success": true,
    "count": 2,
    "data": [
        {
            "_id": "62d1ab0048e2a45c329f74da",
            "title": "hello world",
            "email_alias": "lol@gmail.com",
            "subject": "test announcement",
            "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer",
            "__v": 0
        },
        {
            "_id": "62d1bc60f9b6460d4aca8a14",
            "title": "hello jupiter",
            "email_alias": "lololodns@gmail.com",
            "subject": "second test announcement",
            "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer",
            "__v": 0
        }
    ]
}
```

### 2. Post a new announcement

```http

POST /api/v1/announcement
```

- posts a new announcement.

- Request body structure.

```javascript

{
    "title": "hello jupiter",
    "email_alias": "lololodns@gmail.com",
    "subject": "second test announcement",
    "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer"
}

```

- Example Response on success **(status code 201)**

```javascript

{
    "success": true,
    "data": {
        "title": "hello jupiter",
        "email_alias": "lololodns@gmail.com",
        "subject": "second test announcement",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer",
        "_id": "62d1bc60f9b6460d4aca8a14",
        "__v": 0
    }
}

```

### 3. Delete an announcement.

```http

DELETE /api/v1/announcement/:id
```

**Parameters**

- id -- Delete an announcement with the given id.

- Example Response on success **(status code 200)**


```javascript
{
    "success": true,
    "data": {
        "_id": "62d1ab0048e2a45c329f74da",
        "title": "hello world",
        "email_alias": "lol@gmail.com",
        "subject": "test announcement",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer",
        "__v": 0
    }
}
```

### 4. Update an announcement.

```http

PUT /api/v1/announcement/:id
```

**Parameters**

- id -- Delete an announcement with the given id.

- Request body structure.

```javascript

{
    "title": "hello jupiter",
    "email_alias": "lololodns@gmail.com",
    "subject": "second test announcement",
    "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer"
}

```

- Example Response on success **(status code 200)**

```javascript
{
    "success": true,
    "data": {
        "_id": "62d1bc60f9b6460d4aca8a14",
        "title": "hello jupiter",
        "email_alias": "lololodns@gmail.com",
        "subject": "updated second test announcement",
        "description": "Lorem Ipsum is sy. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer",
        "__v": 0
    }
}
```