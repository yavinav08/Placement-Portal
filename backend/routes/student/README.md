# Api Documentation (Student Side):

## Endpoints:-

### 1. **Add A Student**
- **Branch model should already be registed which student belongs to**
  ```http
  POST /api/student/
  ```
- Request body structure for registering student.

  | Parameter | Type | Required | Description | Default |
  | :--- | :--- | :--- | :--- | :---|
  | `name` | `String` | **true** |  | - 
  | `roll_number` | `Number` | **true** | Student Roll Number | - 
  | `major_name` | `String` | **true** | should match with branch model | - 
  | `major_programe` | `String` | **true** | should match with branch model | - 
  | `major_batch` | `Number` | **true** | should match with branch model | - 
  | `major_cpi` | `Decimal` | **true** |  | - 
  | `gender` | `String` | **true** |  only 'Male', 'Female', 'Other' are permitted | -
  | `mobile_campus` | `Number` | **true** |  | - 
  | `dob` | `Date` | **true** |  | - 
  | `iitg_email` | `String` | **true** | email format must be correct | -
  | `status` | `String` | **true** | ['Placed_Job', 'Placed_Intern', 'Ppo', 'Sitting_Intern', 'Sitting_Placement', 'Inactive'] permitted values | -
  | `nationality` | `String` | **false** | | Indian  
  | `minor_name` | `String` | **true** | should match with branch model | - 
  | `minor_programe` | `String` | **true** | should match with branch model | - 
  | `minor_batch` | `Number` | **true** | should match with branch model | - 
  | `hostel` | `String` | **false** | | -
  | `room_number` | `String` | **false** | | -
  | `minor_cpi` | `Decimal` | **false** |  | - 
  | `alt_email` | `String` | **false** | email format must be correct | -
  | `mobile_home` | `Number` | **false** |  | - 
  | `mobile_campus_alt` | `Number` | **false** |  | - 
  | `disability` | `String` | **false** |  | No 
  | `linkedin_url` | `String` | **false** |  | - 
  | `address` | `String` | **false** |  | - 
  | `pincode` | `Number` | **false** |  | - 
  | `fee_remaining` | `Number` | **false** |  | 0 
  | `backlogs` | `Boolean` | **false** | true or false are only permitted | false 
  | `verified` | `Boolean` | **false** | true or false are only permitted | false 
  | `x_percentage` | `Decimal` | **false** |  | - 
  | `x_pass_year` | `String` | **false** |  | - 
  | `x_board` | `String` | **false** |  | - 
  | `x_exam_medium` | `String` | **false** |  | - 
  | `xii_percentage` | `Decimal` | **false** |  | - 
  | `xii_pass_year` | `String` | **false** |  | - 
  | `xii_exam_board` | `String` | **false** |  | - 
  | `xii_exam_medium` | `String` | **false** |  | - 
  | `gap` | `Boolean` | **false** | true or false are only permitted | -
  | `reason_gap` | `String` | **false** |  | - 

- Example Request body
  ```javascript
  roll_number:35555463
  name:John
  major_name:Mechanical
  major_programe:Btech
  major_batch:2020
  major_cpi:9.9
  gender:Male
  dob:2022355542
  iitg_email:aufhrev@iitg.ac.in
  mobile_campus:5522578963
  fee_remaining:100
  backlogs:false
  verified:true
  status:Ppo
  ```

- Example Response on success **(status code 200)**
  ```javascript
  Success
  ```
- **Remarks:**
  - **major_name**, **major_programe**, **major_batch** should match with the details in branch model.



### 2. **Edit Student Details**
- Only few details in the student model are permitted to be edited.

  ```http
  PUT /api/student/profile/<roll_number>
  example : /api/student/profile/35555463
  ```

- Request body structure

  | Parameter | Type | Required | Description | Default |
  | :--- | :--- | :--- | :--- | :---|
  | `mobile_campus` | `Number` | **false** |  | - 
  | `nationality` | `String` | **false** | | Indian  
  | `hostel` | `String` | **false** | | -
  | `room_number` | `String` | **false** | | -
  | `alt_email` | `String` | **false** | email format must be correct | -
  | `mobile_home` | `Number` | **false** |  | - 
  | `mobile_campus_alt` | `Number` | **false** |  | - 
  | `disability` | `String` | **false** |  | No 
  | `linkedin_url` | `String` | **false** |  | - 
  | `address` | `String` | **false** |  | - 
  | `pincode` | `Number` | **false** |  | - 
  | `x_percentage` | `Decimal` | **false** |  | - 
  | `x_pass_year` | `String` | **false** |  | - 
  | `x_board` | `String` | **false** |  | - 
  | `x_exam_medium` | `String` | **false** |  | - 
  | `xii_percentage` | `Decimal` | **false** |  | - 
  | `xii_pass_year` | `String` | **false** |  | - 
  | `xii_exam_board` | `String` | **false** |  | - 
  | `xii_exam_medium` | `String` | **false** |  | - 
  | `gap` | `Boolean` | **false** | true or false are only permitted | -
  | `reason_gap` | `String` | **false** |  | - 

- Example Response on success **(status code 200)**
  ```javascript
   Updation Successfull
  ```
    

### 3.  **Getting A Student Details**
- URL
  ```http
  GET /api/student/profile/<roll_number>
  example : /api/student/profile/35555463
  ```

- Example Response on success **(status code 200)**
  ```javascript
  {
    "_id": "62bd8780f7576dec44c350f7",
    "name": "John",
    "roll_number": 35555463,
    "major": "62bd671e2eba5d493d498b8a",
    "major_cpi": {
        "$numberDecimal": "9.9"
    },
    "gender": "Male",
    "dob": "1970-01-24T09:45:55.542Z",
    "nationality": "Indian",
    "iitg_email": "aufhrev@iitg.ac.in",
    "mobile_campus": 5522578963,
    "disability": "No",
    "fee_remaining": 100,
    "status": "Ppo",
    "backlogs": false,
    "verified": true,
    "__v": 0
  }
  ```

### 4.  **Adding Student CV**
- URL
  ```http
  POST /api/student/CV/<roll_number>
  example : /api/student/CV/200103123
  ```
- Request body structure

  | Parameter | Type | Required | Description | Default |
  | :--- | :--- | :--- | :--- | :---|
  | `type` | `string` | **true** | "tech", "non_tech", "core" are permitted values  | - 
  | `file` | `file` | **true** | | -  


- Example Response on success **(status code 200)**

  ```javascript
    Success
  ```
### 5.  **Getting Student CV**
- URL
  ```http
  GET /api/student/CV/<roll_number>
  example : /api/student/CV/200103123
  ```
- Request body structure

  | Parameter | Type | Required | Description | Default |
  | :--- | :--- | :--- | :--- | :---|
  | `type` | `string` | **true** | "tech", "non_tech", "core" are permitted values  | - 


- On success the pdf file of cv will be opened in the browser

### 6.  **Jobs Applied Count**
- URL
  ```http
  GET /api/student/jobsCount/<roll_number>
  example : /api/student/jobsCount/200103127
  ```

- Example Response on success **(status code 200)**

  ```javascript
      "Jobs Applied": 1
  ```

### 7.  **Fees details**
- URL
  ```http
  GET /api/student/fee/<roll_number>
  example : /api/student/fee/200103127
  ```

- Example Response on success **(status code 200)**

  ```javascript
      "Fee remaining": 32412,
      "is paid": false,
  ```

### 7.  **Homepage**
- URL
  ```http
  GET /api/student/<roll_number>
  example : /api/student/200103127
  ```

- Example Response on success **(status code 200)**

  ```javascript
      "profile": <student object all details>,
      "announcements": <object same as getting all announcements>,
      "totalJobs" : 100
  ```