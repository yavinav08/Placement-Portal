  

# API DOCUMENTATION (help queries)

  

  

###  Remarks :

  

  

- Read/Post access given to all.
-  Delete, Edit access given to PC, admin.

  

  

  

## Endpoints:-

  

  

  

### 1. **Get All Queries**

  

```http 
GET /api/query
```

  

- Retrieves all queries

  

  

- Example Response on success **(status code 200)**

```javascript
{
    "success": true,
    "count": 2,
    "data": [
        {
            "_id": "62d59532b7793ca13ee363e6",
            "subject": "Hello world query",
            "query": "where is the classroom?",
            "roll_no": 200102016,
            "date": "2022-07-18T17:15:30.838Z",
            "__v": 0
        },
        {
            "_id": "62ec032d4921842993e2f1ab",
            "subject": "prowork query",
            "query": "I love working!",
            "roll_no": 200344316,
            "date": "2022-08-04T17:34:37.334Z",
            "__v": 0
        }
    ]
}
```

  

### 2. **Get a specific query**
 

  

```http
GET /api/query/:id
```
- Retrieves the query with the specific id.

**Parameters**

  

1. id -- id of the query to be deleted.

  

  

- Example Response on success **(status code 200)**

  

  

```javascript
{
    "success": true,
    "data": {
        "_id": "62ec032d4921842993e2f1ab",
        "subject": "prowork query",
        "query": "I love working!",
        "roll_no": 200344316,
        "date": "2022-08-04T17:34:37.334Z",
        "__v": 0
    }
}
```

### 3.  **Create a new query.**

```http
POST /api/query
```


- Request body structure


```javascript
{
"subject":  "antiwork query",
"roll_no":  200344316,
"query":  "I don't want to work, what to do?"
}
```
- Example response on success **(success code 201)**
```javascript
{
    "success": true,
    "data": {
        "subject": "antiwork query",
        "roll_no": 200344316,
        "query": "I don't want to work, what to do?"
    }
}
```

### 4. **Delete a Query.**

```http
DELETE /api/query/:id
```

**Parameters**

  

1. id -- id of the query to be deleted.

  

  

- Example Response on success **(status code 200)**

```javascript
{
    "success": true,
    "data": {
        "_id": "62ec029656f6008f259a1571",
        "subject": "antiwork query",
        "query": "I don't want to work, what to do?",
        "roll_no": 200344316,
        "date": "2022-08-04T17:32:06.023Z",
        "__v": 0
    }
}
```

### 5. **Update  a Query**

```http
PUT /api/query/:id
```


**Parameters**

  

1. id -- id of the query to be deleted.

  

  - Request body structure.
```javascript
{
"subject":  "prowork query",
"roll_no":  200344316,
"query":  "I love working!"
}
```

- Example Response on success **(status code 200)**

```javascript
{
    "success": true,
    "data": {
        "_id": "62ec032d4921842993e2f1ab",
        "subject": "prowork query",
        "query": "I love working!",
        "roll_no": 200344316,
        "date": "2022-08-04T17:34:37.334Z",
        "__v": 0
    }
}
```