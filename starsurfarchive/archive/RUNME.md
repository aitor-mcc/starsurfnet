The backend uses an in-memory H2 database; MySQL and Docker are not required. Database contents are reset when the app stops.

```
Set-Location 'C:\Users\aitor\Documents\personal projects\starsurfnet\starsurfarchive\archive'
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-25'
.\mvnw.cmd spring-boot:run
```
