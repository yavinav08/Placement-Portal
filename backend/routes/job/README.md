
# API DOCUMENTATION (jobs)

  

- Remarks :

  

- Access given to college admin, placement co-ordinators.

  

  

## Endpoints:-

  

  

### 1. **Get All Jobs**

```http

GET /api/v1/job

```

- Retrieves all jobs

  

- Example Response on success **(status code 200)**

  

```javascript

  

{

"success": true,

"count": 2,

"data": [

{

"_id": "62d08309be6f3e0c79d0a8be",

"company_name": "justDial",

"job_designation": "anchor",

"job_description": "learn to work with people you hate",

"num_openings": 7,

"eligibile_programmes": "btech",

"approval_status": true,

"opening_date": "2002-12-09T00:00:00.000Z",

"application_deadline": "2002-12-09T00:00:00.000Z",

"selection_process": {

"ppt": true,

"webinar": false,

"resume_shortlist": true,

"technical_test": true,

"aptitude_test": false,

"offline_test": true,

"online_test": false,

"test_duration": {

"$numberDecimal": "30.5"

},

"test_requirements": "pen paper laptop",

"group_discussion": false,

"on_campus_interview": true,

"telephonic_interview": false,

"skype_interview": false,

"video_conferencing_interview": false,

"medical_test": true,

"_id": "62d08309be6f3e0c79d0a8bf"

},

"salary": {

"currency": "USD",

"details": [

"literally",

"no money"

],

"_id": "62d08309be6f3e0c79d0a8c0"

},

"eligibility": {

"percentage_in_X": {

"$numberDecimal": "95.6"

},

"percentage_in_XII": {

"$numberDecimal": "94.23"

},

"master_student": false,

"_id": "62d08309be6f3e0c79d0a8c1"

},

"__v": 0,

"bond_details": {

"_id": "62d1b0ccf9b6460d4aca89de",

"bond_document": "James"

}

},

{

"_id": "62d08a22caaf6c86d08a587b",

"company_name": "justDial",

"job_designation": "anchor",

"job_description": "learn to work with people you hate",

"num_openings": 7,

"eligibile_programmes": "btech",

"approval_status": true,

"opening_date": "2002-12-09T00:00:00.000Z",

"application_deadline": "2002-12-09T00:00:00.000Z",

"selection_process": {

"ppt": true,

"webinar": false,

"resume_shortlist": true,

"technical_test": true,

"aptitude_test": false,

"offline_test": true,

"online_test": false,

"test_duration": {

"$numberDecimal": "25.46"

},

"test_requirements": "pen paper laptop",

"group_discussion": false,

"on_campus_interview": true,

"telephonic_interview": false,

"skype_interview": false,

"video_conferencing_interview": false,

"medical_test": true,

"_id": "62d08a22caaf6c86d08a587c"

},

"salary": {

"currency": "rupee",

"details": [

"literally",

"no money"

],

"_id": "62d08a22caaf6c86d08a587d"

},

"eligibility": {

"percentage_in_X": {

"$numberDecimal": "95.6"

},

"percentage_in_XII": {

"$numberDecimal": "95.6"

},

"master_student": false,

"_id": "62d08a22caaf6c86d08a587e"

},

"__v": 0

}

]

}

  

```

### 2. **Get a specific job**

  

```http

GET /api/v1/job/:id

```

- Retrieves the job with the specific id.

  

**Parameters**

1. id -- id of the job to be deleted.

  

- Example Response on success **(status code 200)**

  

```javascript

{

"success": true,

"data": {

"_id": "62d08309be6f3e0c79d0a8be",

"company_name": "justDial",

"job_designation": "anchor",

"job_description": "learn to work with people you hate",

"num_openings": 7,

"eligibile_programmes": "btech",

"approval_status": true,

"opening_date": "2002-12-09T00:00:00.000Z",

"application_deadline": "2002-12-09T00:00:00.000Z",

"selection_process": {

"ppt": true,

"webinar": false,

"resume_shortlist": true,

"technical_test": true,

"aptitude_test": false,

"offline_test": true,

"online_test": false,

"test_duration": {

"$numberDecimal": "30.5"

},

"test_requirements": "pen paper laptop",

"group_discussion": false,

"on_campus_interview": true,

"telephonic_interview": false,

"skype_interview": false,

"video_conferencing_interview": false,

"medical_test": true,

"_id": "62d08309be6f3e0c79d0a8bf"

},

"salary": {

"currency": "USD",

"details": [

"literally",

"no money"

],

"_id": "62d08309be6f3e0c79d0a8c0"

},

"eligibility": {

"percentage_in_X": {

"$numberDecimal": "95.6"

},

"percentage_in_XII": {

"$numberDecimal": "94.23"

},

"master_student": false,

"_id": "62d08309be6f3e0c79d0a8c1"

},

"__v": 0,

"bond_details": {

"_id": "62d1b373f9b6460d4aca89e6",

"bond_document": "James"

}

}

}

```

  

### 3. Post a new job

```http

POST /api/v1/job

```

  

- Post a new job listing.

  

- Request body structure.

  

```javascript

{

"company_name": "Cadbury",

"job_designation": "chocolate",

"job_description": "get eaten",

"num_openings": 3,

"eligibile_programmes": "btech",

"approval_status": true,

"opening_date": "2002-12-09",

"application_deadline": "2012-12-09",

"selection_process": {

"ppt": false,

"webinar": false,

"resume_shortlist": false,

"technical_test": true,

"aptitude_test": false,

"offline_test": true,

"online_test": false,

"test_duration": 25.46,

"test_requirements": "pen paper laptop",

"group_discussion": false,

"on_campus_interview": true,

"telephonic_interview": false,

"skype_interview": false,

"video_conferencing_interview": false,

"medical_test": true

},

"salary": {

"currency": "rupee",

"details": [

"literally",

"no money"

]

},

"eligibility": {

"percentage_in_X": 95.6,

"percentage_in_XII": 99.6,

"master_student": false

},

"bond_details": {

"bond_document": "bond-doc",

"bond_duration_years": 5,

"bond_duration_months": 6,

"bond_details": "b-dsjfsafs"

}

}

```

  

- Example Response on success **(status code 201)**

```javascript

{

"success": true,

"data": {

"company_name": "Cadbury",

"job_designation": "chocolate",

"job_description": "get eaten",

"num_openings": 3,

"eligibile_programmes": "btech",

"approval_status": true,

"opening_date": "2002-12-09T00:00:00.000Z",

"application_deadline": "2012-12-09T00:00:00.000Z",

"bond_details": {

"bond_document": "bond-doc",

"bond_duration_years": 5,

"bond_duration_months": 6,

"bond_details": "b-dsjfsafs",

"_id": "62d1b80af9b6460d4aca89ec"

},

"selection_process": {

"ppt": false,

"webinar": false,

"resume_shortlist": false,

"technical_test": true,

"aptitude_test": false,

"offline_test": true,

"online_test": false,

"test_duration": {

"$numberDecimal": "25.46"

},

"test_requirements": "pen paper laptop",

"group_discussion": false,

"on_campus_interview": true,

"telephonic_interview": false,

"skype_interview": false,

"video_conferencing_interview": false,

"medical_test": true,

"_id": "62d1b80af9b6460d4aca89ed"

},

"salary": {

"currency": "rupee",

"details": [

"literally",

"no money"

],

"_id": "62d1b80af9b6460d4aca89ee"

},

"eligibility": {

"percentage_in_X": {

"$numberDecimal": "95.6"

},

"percentage_in_XII": {

"$numberDecimal": "99.6"

},

"master_student": false,

"_id": "62d1b80af9b6460d4aca89ef"

},

"_id": "62d1b80af9b6460d4aca89eb",

"__v": 0

}

}

```

### 4. Delete a specific job

```http

DELETE /api/v1/job/:id

```
**Parameters**
1. id -- id of the job to be deleted.

- Example Response on success **(status code 200)**

```javascript
{

"success":  true,

"data":  {

"_id":  "62d1b80af9b6460d4aca89eb",

"company_name":  "Cadbury",

"job_designation":  "chocolate",

"job_description":  "get eaten",

"num_openings":  3,

"eligibile_programmes":  "btech",

"approval_status":  true,

"opening_date":  "2002-12-09T00:00:00.000Z",

"application_deadline":  "2012-12-09T00:00:00.000Z",

"bond_details":  {

"bond_document":  "bond-doc",

"bond_duration_years":  5,

"bond_duration_months":  6,

"bond_details":  "b-dsjfsafs",

"_id":  "62d1b80af9b6460d4aca89ec"

},

"selection_process":  {

"ppt":  false,

"webinar":  false,

"resume_shortlist":  false,

"technical_test":  true,

"aptitude_test":  false,

"offline_test":  true,

"online_test":  false,

"test_duration":  {

"$numberDecimal":  "25.46"

},

"test_requirements":  "pen paper laptop",

"group_discussion":  false,

"on_campus_interview":  true,

"telephonic_interview":  false,

"skype_interview":  false,

"video_conferencing_interview":  false,

"medical_test":  true,

"_id":  "62d1b80af9b6460d4aca89ed"

},

"salary":  {

"currency":  "rupee",

"details":  [

"literally",

"no money"

],

"_id":  "62d1b80af9b6460d4aca89ee"

},

"eligibility":  {

"percentage_in_X":  {

"$numberDecimal":  "95.6"

},

"percentage_in_XII":  {

"$numberDecimal":  "99.6"

},

"master_student":  false,

"_id":  "62d1b80af9b6460d4aca89ef"

},

"__v":  0

}

}
```

### 5. Update a job description

```http

PUT /api/v1/job/:id

```
**Parameters**
1. id -- id of the job to be updated.

- Example Response on success **(status code 200)**

```javascript
{
    "success": true,
    "data": {
        "_id": "62d08309be6f3e0c79d0a8be",
        "company_name": "justDial",
        "job_designation": "anchor",
        "job_description": "learn to work with people you hate",
        "num_openings": 7,
        "eligibile_programmes": "btech",
        "approval_status": true,
        "opening_date": "2002-12-09T00:00:00.000Z",
        "application_deadline": "2002-12-09T00:00:00.000Z",
        "selection_process": {
            "ppt": true,
            "webinar": false,
            "resume_shortlist": true,
            "technical_test": true,
            "aptitude_test": false,
            "offline_test": true,
            "online_test": false,
            "test_duration": {
                "$numberDecimal": "30.5"
            },
            "test_requirements": "pen paper laptop",
            "group_discussion": false,
            "on_campus_interview": true,
            "telephonic_interview": false,
            "skype_interview": false,
            "video_conferencing_interview": false,
            "medical_test": true,
            "_id": "62d08309be6f3e0c79d0a8bf"
        },
        "salary": {
            "currency": "USD",
            "details": [
                "literally",
                "no money"
            ],
            "_id": "62d08309be6f3e0c79d0a8c0"
        },
        "eligibility": {
            "percentage_in_X": {
                "$numberDecimal": "95.6"
            },
            "percentage_in_XII": {
                "$numberDecimal": "94.23"
            },
            "master_student": false,
            "_id": "62d08309be6f3e0c79d0a8c1"
        },
        "__v": 0,
        "bond_details": {
            "_id": "62d1bac0f9b6460d4aca8a11",
            "bond_document": "James"
        }
    }
}
```