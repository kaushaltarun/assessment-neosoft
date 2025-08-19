#####

1. Install packages

npm install 

###
2. Create .env file in the root folder and update some variables
```


DB_PORT={port_db}
DB_HOST={your_host}
DB_USER={your_user}
DB_PASSWORD={your_password}
DB_NAME={your_db}
PORT={your_running_port}
JWT_SECRET=test
```

#### 1.2. Running
```$ npm run dev```


#### 1.3 insert company name
```$INSERT INTO companies (`name`, `isDeleted`, `createdAt`, `updatedAt`)VALUES ('IT Services', false, NOW(), NOW());```

### 1.4 insert user

```$INSERT INTO users (`name`, `email`, `password`, `companyId`, `roleId`, `createdById`, `isDeleted`, `createdAt`, `updatedAt`)
VALUES (
  'Kaushal', 
  'kaushal@example.com', 
  '$2a$08$gWF555rO.w2p7O1nt4eIT.nAd6b4kBZTKIqf2cITMYZa4nf9spogm'
   1, 
  1, 
  NULL, 
  false,
  NOW(),
  NOW()
);
```

### api routes

base url start from :-http://locahhost:6000/api/v1

1 /user/login - login url
